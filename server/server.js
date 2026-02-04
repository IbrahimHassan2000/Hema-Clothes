import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import sqlite3 from "sqlite3";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const JWT_SECRET = "ibra_local_secret_change_me";

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true }));

const dbPath = path.join(__dirname, "data.db");
const backupsDir = path.join(__dirname, "backups");
let db = new sqlite3.Database(dbPath);

function openDb() {
  db = new sqlite3.Database(dbPath);
}

function closeDb() {
  return new Promise((resolve, reject) => {
    db.close((err) => {
      if (err) reject(err);
      else resolve();
    });
  });
}

function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
}

function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

async function initDb() {
  await fs.promises.mkdir(backupsDir, { recursive: true });
  await run(
    `CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'customer',
      banned INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL
    )`
  );

  const admin = await get("SELECT * FROM users WHERE email = ?", [
    "admin@ibra.local",
  ]);
  if (!admin) {
    const passwordHash = bcrypt.hashSync("admin123", 10);
    await run(
      "INSERT INTO users (name, email, password_hash, role, banned, created_at) VALUES (?, ?, ?, ?, ?, ?)",
      ["Admin", "admin@ibra.local", passwordHash, "admin", 0, Date.now()]
    );
  }

  await run(
    `CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      sku TEXT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      price REAL NOT NULL,
      image TEXT,
      note TEXT,
      tag TEXT,
      created_at INTEGER NOT NULL
    )`
  );

  const columns = await all("PRAGMA table_info(products)");
  const columnNames = new Set(columns.map((col) => col.name));
  if (!columnNames.has("stock")) {
    await run("ALTER TABLE products ADD COLUMN stock INTEGER NOT NULL DEFAULT 0");
  }
  if (!columnNames.has("sku")) {
    await run("ALTER TABLE products ADD COLUMN sku TEXT");
  }
  if (!columnNames.has("low_stock_threshold")) {
    await run(
      "ALTER TABLE products ADD COLUMN low_stock_threshold INTEGER NOT NULL DEFAULT 5"
    );
  }
  if (!columnNames.has("wholesale_price")) {
    await run(
      "ALTER TABLE products ADD COLUMN wholesale_price REAL NOT NULL DEFAULT 0"
    );
  }
  if (!columnNames.has("retail_price")) {
    await run(
      "ALTER TABLE products ADD COLUMN retail_price REAL NOT NULL DEFAULT 0"
    );
  }

  await run(
    `CREATE TABLE IF NOT EXISTS role_changes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      actor_id INTEGER NOT NULL,
      actor_email TEXT NOT NULL,
      target_id INTEGER NOT NULL,
      target_email TEXT NOT NULL,
      from_role TEXT NOT NULL,
      to_role TEXT NOT NULL,
      created_at INTEGER NOT NULL
    )`
  );

  await run(
    `CREATE TABLE IF NOT EXISTS backup_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      actor_id INTEGER NOT NULL,
      actor_email TEXT NOT NULL,
      action TEXT NOT NULL,
      target TEXT NOT NULL,
      mode TEXT,
      size_bytes INTEGER,
      filename TEXT,
      created_at INTEGER NOT NULL
    )`
  );
}

function createToken(user) {
  return jwt.sign(
    { id: user.id, role: user.role, email: user.email, name: user.name },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}

async function authMiddleware(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: "unauthorized" });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const user = await get("SELECT * FROM users WHERE id = ?", [payload.id]);
    if (!user) return res.status(401).json({ error: "unauthorized" });
    if (user.banned) return res.status(403).json({ error: "banned" });
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ error: "unauthorized" });
  }
}

function adminOnly(req, res, next) {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ error: "forbidden" });
  }
  next();
}

function allowRoles(roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user?.role)) {
      return res.status(403).json({ error: "forbidden" });
    }
    next();
  };
}

app.post("/api/register", async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ error: "missing_fields" });
  }
  const existing = await get("SELECT id FROM users WHERE email = ?", [
    email.toLowerCase(),
  ]);
  if (existing) return res.status(400).json({ error: "exists" });

  const passwordHash = bcrypt.hashSync(password, 10);
  const result = await run(
    "INSERT INTO users (name, email, password_hash, role, banned, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    [name, email.toLowerCase(), passwordHash, "customer", 0, Date.now()]
  );
  return res.json({ id: result.lastID });
});

app.post("/api/login", async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: "missing_fields" });
  }
  const user = await get("SELECT * FROM users WHERE email = ?", [
    email.toLowerCase(),
  ]);
  if (!user) return res.status(401).json({ error: "invalid" });
  if (user.banned) return res.status(403).json({ error: "banned" });

  const ok = bcrypt.compareSync(password, user.password_hash);
  if (!ok) return res.status(401).json({ error: "invalid" });

  const token = createToken(user);
  return res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  });
});

app.get("/api/me", authMiddleware, async (req, res) => {
  const user = req.user;
  return res.json({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  });
});

app.get("/api/users", authMiddleware, adminOnly, async (req, res) => {
  const users = await all(
    "SELECT id, name, email, role, banned, created_at FROM users ORDER BY created_at DESC"
  );
  return res.json(users);
});

app.post("/api/users/:id/ban", authMiddleware, adminOnly, async (req, res) => {
  const userId = Number(req.params.id);
  const { banned } = req.body || {};
  if (!Number.isFinite(userId)) return res.status(400).json({ error: "bad_id" });
  await run("UPDATE users SET banned = ? WHERE id = ?", [banned ? 1 : 0, userId]);
  return res.json({ ok: true });
});

app.post("/api/users/:id/role", authMiddleware, adminOnly, async (req, res) => {
  const userId = Number(req.params.id);
  const { role } = req.body || {};
  if (!Number.isFinite(userId)) return res.status(400).json({ error: "bad_id" });
  if (!["customer", "staff", "management", "admin"].includes(role)) {
    return res.status(400).json({ error: "bad_role" });
  }
  const target = await get("SELECT role, email FROM users WHERE id = ?", [userId]);
  if (!target) return res.status(404).json({ error: "not_found" });
  if (target.role === "admin") {
    return res.status(403).json({ error: "protected" });
  }
  await run("UPDATE users SET role = ? WHERE id = ?", [role, userId]);
  await run(
    "INSERT INTO role_changes (actor_id, actor_email, target_id, target_email, from_role, to_role, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [
      req.user.id,
      req.user.email,
      userId,
      target.email,
      target.role,
      role,
      Date.now(),
    ]
  );
  return res.json({ ok: true });
});

app.get("/api/role-changes", authMiddleware, adminOnly, async (req, res) => {
  const rows = await all(
    "SELECT actor_email, target_email, from_role, to_role, created_at FROM role_changes ORDER BY created_at DESC LIMIT 200"
  );
  return res.json(rows);
});

app.get("/api/backup/users", authMiddleware, adminOnly, async (req, res) => {
  const users = await all(
    "SELECT id, name, email, role, banned, created_at FROM users ORDER BY created_at DESC"
  );
  return res.json({ version: 1, exportedAt: Date.now(), users });
});

app.post("/api/restore/users", authMiddleware, adminOnly, async (req, res) => {
  const { users, mode } = req.body || {};
  if (!Array.isArray(users)) return res.status(400).json({ error: "bad_payload" });

  if (mode === "replace") {
    await run("DELETE FROM users WHERE role != 'admin'");
  }

  for (const user of users) {
    if (!user?.email || !user?.name) continue;
    const role = ["customer", "staff", "management", "admin"].includes(user.role)
      ? user.role
      : "customer";
    if (role === "admin") continue;
    await run(
      `INSERT INTO users (name, email, password_hash, role, banned, created_at)
       VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(email) DO UPDATE SET
         name = excluded.name,
         role = excluded.role,
         banned = excluded.banned`,
      [
        user.name,
        user.email.toLowerCase(),
        "restored_no_password",
        role,
        Number(user.banned) ? 1 : 0,
        Number(user.created_at) || Date.now(),
      ]
    );
  }
  return res.json({ ok: true });
});

app.get("/api/backup/db", authMiddleware, adminOnly, async (req, res) => {
  res.setHeader("Content-Type", "application/octet-stream");
  res.setHeader("Content-Disposition", "attachment; filename=ibra-data.db");
  res.sendFile(dbPath);
});

app.post("/api/restore/db", authMiddleware, adminOnly, async (req, res) => {
  const { data } = req.body || {};
  if (!data || typeof data !== "string") {
    return res.status(400).json({ error: "bad_payload" });
  }
  const buffer = Buffer.from(data, "base64");
  const tempPath = path.join(__dirname, "data.restore.tmp");
  await fs.promises.writeFile(tempPath, buffer);
  await closeDb();
  await fs.promises.copyFile(tempPath, dbPath);
  await fs.promises.unlink(tempPath);
  openDb();
  return res.json({ ok: true });
});

app.post(
  "/api/backup/db/create",
  authMiddleware,
  allowRoles(["admin", "management"]),
  async (req, res) => {
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const filename = `ibra-data-${stamp}.db`;
  const targetPath = path.join(backupsDir, filename);
  await fs.promises.copyFile(dbPath, targetPath);
  const stats = await fs.promises.stat(targetPath);
  await run(
    "INSERT INTO backup_logs (actor_id, actor_email, action, target, mode, size_bytes, filename, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    [req.user.id, req.user.email, "backup", "database", null, stats.size, filename, Date.now()]
  );
    return res.json({ filename, size: stats.size, createdAt: Date.now() });
  }
);

app.post(
  "/api/backup/db/create-path",
  authMiddleware,
  allowRoles(["admin", "management"]),
  async (req, res) => {
    const { dir } = req.body || {};
    if (!dir || typeof dir !== "string") {
      return res.status(400).json({ error: "bad_path" });
    }
    const resolved = path.resolve(dir);
    let statsDir;
    try {
      statsDir = await fs.promises.stat(resolved);
    } catch (error) {
      return res.status(400).json({ error: "path_not_found" });
    }
    if (!statsDir.isDirectory()) {
      return res.status(400).json({ error: "not_directory" });
    }
    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    const filename = `ibra-data-${stamp}.db`;
    const targetPath = path.join(resolved, filename);
    await fs.promises.copyFile(dbPath, targetPath);
    const stats = await fs.promises.stat(targetPath);
    await run(
      "INSERT INTO backup_logs (actor_id, actor_email, action, target, mode, size_bytes, filename, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [req.user.id, req.user.email, "backup", "database-custom", resolved, stats.size, filename, Date.now()]
    );
    return res.json({ filename, size: stats.size, createdAt: Date.now(), path: targetPath });
  }
);

app.get(
  "/api/backup/db/list",
  authMiddleware,
  allowRoles(["admin", "management"]),
  async (req, res) => {
  const files = await fs.promises.readdir(backupsDir);
  const backups = [];
  for (const file of files) {
    if (!file.endsWith(".db")) continue;
    const filePath = path.join(backupsDir, file);
    const stats = await fs.promises.stat(filePath);
    backups.push({ filename: file, size: stats.size, createdAt: stats.mtimeMs });
  }
  backups.sort((a, b) => b.createdAt - a.createdAt);
    return res.json(backups);
  }
);

app.post(
  "/api/backup/db/restore",
  authMiddleware,
  allowRoles(["admin", "management"]),
  async (req, res) => {
  const { filename } = req.body || {};
  if (!filename || typeof filename !== "string") {
    return res.status(400).json({ error: "bad_payload" });
  }
  const safeName = path.basename(filename);
  const sourcePath = path.join(backupsDir, safeName);
  const exists = fs.existsSync(sourcePath);
  if (!exists) return res.status(404).json({ error: "not_found" });

  await closeDb();
  await fs.promises.copyFile(sourcePath, dbPath);
  openDb();

  const stats = await fs.promises.stat(sourcePath);
  await run(
    "INSERT INTO backup_logs (actor_id, actor_email, action, target, mode, size_bytes, filename, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    [req.user.id, req.user.email, "restore", "database", "replace", stats.size, safeName, Date.now()]
  );
    return res.json({ ok: true });
  }
);

app.get(
  "/api/backup/db/file",
  authMiddleware,
  allowRoles(["admin", "management"]),
  async (req, res) => {
    const filename = req.query?.filename;
    if (!filename || typeof filename !== "string") {
      return res.status(400).json({ error: "bad_payload" });
    }
    const safeName = path.basename(filename);
    const sourcePath = path.join(backupsDir, safeName);
    const exists = fs.existsSync(sourcePath);
    if (!exists) return res.status(404).json({ error: "not_found" });
    res.setHeader("Content-Type", "application/octet-stream");
    res.setHeader("Content-Disposition", `attachment; filename=${safeName}`);
    res.sendFile(sourcePath);
  }
);

app.get(
  "/api/backup/logs",
  authMiddleware,
  allowRoles(["admin", "management"]),
  async (req, res) => {
  const rows = await all(
    "SELECT actor_email, action, target, mode, size_bytes, filename, created_at FROM backup_logs ORDER BY created_at DESC LIMIT 200"
  );
    return res.json(rows);
  }
);

app.get("/api/products", async (req, res) => {
  const products = await all(
    "SELECT id, sku, name, category, price, image, note, tag, stock, low_stock_threshold, wholesale_price, retail_price FROM products ORDER BY created_at DESC"
  );
  return res.json(products);
});

function categoryToPrefix(category = "") {
  const value = category.toString().trim().toLowerCase();
  if (!value) return "GEN";
  const normalized = value
    .replace(/[إأآ]/g, "ا")
    .replace(/[ة]/g, "ه")
    .replace(/[ى]/g, "ي");
  if (normalized.includes("men") || normalized.includes("رجال") || normalized.includes("رجالي"))
    return "MEN";
  if (
    normalized.includes("women") ||
    normalized.includes("نسائي") ||
    normalized.includes("نساء")
  )
    return "WOM";
  if (normalized.includes("kids") || normalized.includes("اطفال") || normalized.includes("طفل"))
    return "KID";
  if (
    normalized.includes("access") ||
    normalized.includes("اكسسو") ||
    normalized.includes("اكسسوار")
  )
    return "ACC";
  return "GEN";
}

async function generateSku(category) {
  const prefix = categoryToPrefix(category);
  const like = `${prefix}-%`;
  const row = await get("SELECT sku FROM products WHERE sku LIKE ? ORDER BY sku DESC LIMIT 1", [
    like,
  ]);
  const last = row?.sku || "";
  const lastNum = Number.parseInt(last.split("-")[1] || "0", 10) || 0;
  const nextNum = lastNum + 1;
  const padded = nextNum.toString().padStart(4, "0");
  return `${prefix}-${padded}`;
}

app.post("/api/products", authMiddleware, allowRoles(["admin", "management"]), async (req, res) => {
  const {
    sku,
    name,
    category,
    price,
    image,
    note,
    tag,
    stock,
    lowStockThreshold,
    wholesalePrice,
    retailPrice,
  } = req.body || {};
  if (!name || !category || !Number.isFinite(Number(price))) {
    return res.status(400).json({ error: "missing_fields" });
  }
  const parsedStock = Number.isFinite(Number(stock)) ? Number(stock) : 0;
  const parsedThreshold = Number.isFinite(Number(lowStockThreshold))
    ? Number(lowStockThreshold)
    : 5;
  const parsedWholesale = Number.isFinite(Number(wholesalePrice))
    ? Number(wholesalePrice)
    : 0;
  const parsedRetail = Number.isFinite(Number(retailPrice))
    ? Number(retailPrice)
    : Number(price);
  const finalSku = sku && sku.toString().trim() ? sku.toString().trim() : await generateSku(category);
  const id = `prod_${Date.now()}_${Math.random().toString(16).slice(2)}`;
  await run(
    "INSERT INTO products (id, sku, name, category, price, image, note, tag, stock, low_stock_threshold, wholesale_price, retail_price, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
    [
      id,
      finalSku,
      name,
      category,
      Number(price),
      image || "",
      note || "",
      tag || "New",
      parsedStock,
      parsedThreshold,
      parsedWholesale,
      parsedRetail,
      Date.now(),
    ]
  );
  return res.json({ id, sku: finalSku });
});

app.put("/api/products/:id", authMiddleware, allowRoles(["admin", "management"]), async (req, res) => {
  const { id } = req.params;
  const {
    sku,
    name,
    category,
    price,
    image,
    note,
    tag,
    stock,
    lowStockThreshold,
    wholesalePrice,
    retailPrice,
  } = req.body || {};
  if (!id || !name || !category || !Number.isFinite(Number(price))) {
    return res.status(400).json({ error: "missing_fields" });
  }
  const parsedStock = Number.isFinite(Number(stock)) ? Number(stock) : 0;
  const parsedThreshold = Number.isFinite(Number(lowStockThreshold))
    ? Number(lowStockThreshold)
    : 5;
  const parsedWholesale = Number.isFinite(Number(wholesalePrice))
    ? Number(wholesalePrice)
    : 0;
  const parsedRetail = Number.isFinite(Number(retailPrice))
    ? Number(retailPrice)
    : Number(price);
  const nextSku = sku && sku.toString().trim() ? sku.toString().trim() : null;
  await run(
    "UPDATE products SET sku = COALESCE(?, sku), name = ?, category = ?, price = ?, image = ?, note = ?, tag = ?, stock = ?, low_stock_threshold = ?, wholesale_price = ?, retail_price = ? WHERE id = ?",
    [
      nextSku,
      name,
      category,
      Number(price),
      image || "",
      note || "",
      tag || "New",
      parsedStock,
      parsedThreshold,
      parsedWholesale,
      parsedRetail,
      id,
    ]
  );
  return res.json({ ok: true });
});

app.delete("/api/products/:id", authMiddleware, allowRoles(["admin", "management"]), async (req, res) => {
  const { id } = req.params;
  if (!id) return res.status(400).json({ error: "missing_id" });
  await run("DELETE FROM products WHERE id = ?", [id]);
  return res.json({ ok: true });
});

app.post("/api/products/migrate", authMiddleware, adminOnly, async (req, res) => {
  const { products } = req.body || {};
  if (!Array.isArray(products)) return res.status(400).json({ error: "bad_payload" });
  for (const product of products) {
    if (!product?.id || !product?.name || !product?.category) continue;
    const parsedStock = Number.isFinite(Number(product.stock))
      ? Number(product.stock)
      : 0;
    const parsedThreshold = Number.isFinite(Number(product.lowStockThreshold))
      ? Number(product.lowStockThreshold)
      : Number.isFinite(Number(product.low_stock_threshold))
        ? Number(product.low_stock_threshold)
        : 5;
    const parsedWholesale = Number.isFinite(Number(product.wholesalePrice))
      ? Number(product.wholesalePrice)
      : Number.isFinite(Number(product.wholesale_price))
        ? Number(product.wholesale_price)
        : 0;
    const parsedRetail = Number.isFinite(Number(product.retailPrice))
      ? Number(product.retailPrice)
      : Number.isFinite(Number(product.retail_price))
        ? Number(product.retail_price)
        : Number(product.price) || 0;
    await run(
      `INSERT INTO products (id, sku, name, category, price, image, note, tag, stock, low_stock_threshold, wholesale_price, retail_price, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         sku = excluded.sku,
         name = excluded.name,
         category = excluded.category,
         price = excluded.price,
         image = excluded.image,
         note = excluded.note,
         tag = excluded.tag,
         stock = excluded.stock,
         low_stock_threshold = excluded.low_stock_threshold,
         wholesale_price = excluded.wholesale_price,
         retail_price = excluded.retail_price`,
      [
        product.id,
        product.sku || "",
        product.name,
        product.category,
        Number(product.price) || 0,
        product.image || "",
        product.note || "",
        product.tag || "New",
        parsedStock,
        parsedThreshold,
        parsedWholesale,
        parsedRetail,
        Date.now(),
      ]
    );
  }
  return res.json({ ok: true });
});

app.get("/api/backup/products", authMiddleware, allowRoles(["admin", "management"]), async (req, res) => {
  const products = await all("SELECT * FROM products ORDER BY created_at DESC");
  return res.json({ version: 1, exportedAt: Date.now(), products });
});

app.post("/api/restore/products", authMiddleware, allowRoles(["admin", "management"]), async (req, res) => {
  const { products, mode } = req.body || {};
  if (!Array.isArray(products)) return res.status(400).json({ error: "bad_payload" });

  if (mode === "replace") {
    await run("DELETE FROM products");
  }

  for (const product of products) {
    if (!product?.id || !product?.name || !product?.category) continue;
    await run(
      `INSERT INTO products (
        id, sku, name, category, price, image, note, tag, stock, low_stock_threshold,
        wholesale_price, retail_price, created_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        sku = excluded.sku,
        name = excluded.name,
        category = excluded.category,
        price = excluded.price,
        image = excluded.image,
        note = excluded.note,
        tag = excluded.tag,
        stock = excluded.stock,
        low_stock_threshold = excluded.low_stock_threshold,
        wholesale_price = excluded.wholesale_price,
        retail_price = excluded.retail_price`,
      [
        product.id,
        product.sku || "",
        product.name,
        product.category,
        Number(product.price) || 0,
        product.image || "",
        product.note || "",
        product.tag || "New",
        Number(product.stock) || 0,
        Number(product.low_stock_threshold) || 5,
        Number(product.wholesale_price) || 0,
        Number(product.retail_price) || Number(product.price) || 0,
        Number(product.created_at) || Date.now(),
      ]
    );
  }
  return res.json({ ok: true });
});

app.post("/api/stock/consume", async (req, res) => {
  const { items } = req.body || {};
  if (!Array.isArray(items)) return res.status(400).json({ error: "bad_payload" });

  for (const item of items) {
    const id = item?.id;
    const qty = Number(item?.qty);
    if (!id || !Number.isFinite(qty) || qty <= 0) continue;
    const product = await get("SELECT stock FROM products WHERE id = ?", [id]);
    if (!product) continue;
    const currentStock = Number(product.stock) || 0;
    const nextStock = Math.max(0, currentStock - qty);
    await run("UPDATE products SET stock = ? WHERE id = ?", [nextStock, id]);
  }

  return res.json({ ok: true });
});

const webRoot = path.join(__dirname, "..", "");
app.use(express.static(webRoot));

app.get("/", (req, res) => {
  res.sendFile(path.join(webRoot, "index.html"));
});

initDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
