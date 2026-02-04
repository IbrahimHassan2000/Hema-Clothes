const storageKeys = {
  products: "ibra_products",
  cart: "ibra_cart",
  lang: "ibra_lang",
  payments: "ibra_payments",
  theme: "ibra_theme",
  authToken: "ibra_auth_token",
  productsMigrated: "ibra_products_migrated",
};

const cartCount = document.getElementById("cartCount");
const cartButton = document.getElementById("cartButton");
const cartDrawer = document.getElementById("cartDrawer");
const cartClose = document.getElementById("cartClose");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const confirmOrderButton = document.getElementById("confirmOrder");
const overlay = document.getElementById("overlay");
const paymentPanel = document.getElementById("paymentPanel");
const paymentClose = document.getElementById("paymentClose");
const paymentNumber = document.getElementById("paymentNumber");
const paymentAmount = document.getElementById("paymentAmount");
const copyNumber = document.getElementById("copyNumber");
const copyAmount = document.getElementById("copyAmount");
const paymentForm = document.getElementById("paymentForm");
const receiptFile = document.getElementById("receiptFile");
const productPanel = document.getElementById("productPanel");
const productClose = document.getElementById("productClose");
const productMain = document.getElementById("productMain");
const productThumbs = document.getElementById("productThumbs");
const productCategoryEl = document.getElementById("detailProductCategory");
const productTitleEl = document.getElementById("productTitle");
const productNoteEl = document.getElementById("detailProductNote");
const productPriceEl = document.getElementById("detailProductPrice");
const productColorsEl = document.getElementById("productColors");
const productSizesEl = document.getElementById("productSizes");
const productQtyDec = document.getElementById("productQtyDec");
const productQtyInc = document.getElementById("productQtyInc");
const productQtyValue = document.getElementById("productQtyValue");
const productAdd = document.getElementById("productAdd");
const productSave = document.getElementById("productSave");
const productStars = document.getElementById("productStars");
const productRatingValue = document.getElementById("productRatingValue");
const productRatingCount = document.getElementById("productRatingCount");
const productSuggestions = document.getElementById("productSuggestions");
const productShipping = document.getElementById("productShipping");
const showcaseTop = document.getElementById("showcaseTop");
const showcaseNew = document.getElementById("showcaseNew");
const showcaseGrid = document.getElementById("showcaseGrid");
const showcaseFeatureLarge = document.getElementById("showcaseFeatureLarge");
const showcaseFeatureSmallA = document.getElementById("showcaseFeatureSmallA");

const productGrid = document.getElementById("productGrid");
const highlightGrid = document.getElementById("highlightGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");
const resetFilters = document.getElementById("resetFilters");
const categoryCards = document.querySelectorAll(".category-card");
const categoryCircles = document.querySelectorAll(".category-circle");

const adminToggle = document.getElementById("adminToggle");
const adminPanel = document.getElementById("adminPanel");
const adminClose = document.getElementById("adminClose");
const adminForm = document.getElementById("adminForm");
const adminSubmit = adminForm?.querySelector("button[type=\"submit\"]");
const adminList = document.getElementById("adminList");
const paymentList = document.getElementById("paymentList");
const productImageFile = document.getElementById("productImageFile");
const productStock = document.getElementById("productStock");
const productLowStock = document.getElementById("productLowStock");
const productSku = document.getElementById("productSku");
const printProductsReport = document.getElementById("printProductsReport");
const printInventoryReport = document.getElementById("printInventoryReport");
const langToggle = document.getElementById("langToggle");
const themeToggle = document.getElementById("themeToggle");
const bgImage = document.querySelector(".bg-image");
const authToggle = document.getElementById("authToggle");
const authPanel = document.getElementById("authPanel");
const authClose = document.getElementById("authClose");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const authStatus = document.getElementById("authStatus");
const logoutButton = document.getElementById("logoutButton");
const showRegisterButton = document.getElementById("showRegister");
const showLoginButton = document.getElementById("showLogin");
const userList = document.getElementById("userList");
const roleLog = document.getElementById("roleLog");
const userRoleFilter = document.getElementById("userRoleFilter");
const stockAlerts = document.getElementById("stockAlerts");
const inventoryReport = document.getElementById("inventoryReport");
const exportInventory = document.getElementById("exportInventory");
const tabProducts = document.getElementById("tabProducts");
const tabInventory = document.getElementById("tabInventory");
const tabUsers = document.getElementById("tabUsers");
const productsTab = document.getElementById("productsTab");
const inventoryTab = document.getElementById("inventoryTab");
const usersTab = document.getElementById("usersTab");
const inventoryReportAlt = document.getElementById("inventoryReportAlt");
const stockAlertsAlt = document.getElementById("stockAlertsAlt");
const exportInventoryAlt = document.getElementById("exportInventoryAlt");
const inventorySearch = document.getElementById("inventorySearch");
const inventoryCategory = document.getElementById("inventoryCategory");
const inventoryStockFilter = document.getElementById("inventoryStockFilter");
const backupProducts = document.getElementById("backupProducts");
const restoreProducts = document.getElementById("restoreProducts");
const restoreFile = document.getElementById("restoreFile");
const tabBackup = document.getElementById("tabBackup");
const backupTab = document.getElementById("backupTab");
const createDbBackup = document.getElementById("createDbBackup");
const restoreLatestDb = document.getElementById("restoreLatestDb");
const backupList = document.getElementById("backupList");
const backupLogs = document.getElementById("backupLogs");
const notifWrap = document.getElementById("notifWrap");
const notifButton = document.getElementById("notifButton");
const notifPanel = document.getElementById("notifPanel");
const notifList = document.getElementById("notifList");
const notifCount = document.getElementById("notifCount");

let currentUser = null;
let productsCache = [];
let showcaseCategoryFilter = "all";

const fallbackGradients = [
  "linear-gradient(135deg, #8fb2d9, #476ba8)",
  "linear-gradient(135deg, #f6d365, #fda085)",
  "linear-gradient(135deg, #c7d2d9, #7b8a93)",
  "linear-gradient(135deg, #f0848d, #b5445b)",
  "linear-gradient(135deg, #cbb4f6, #7a5ff0)",
  "linear-gradient(135deg, #cde4b7, #7fb069)",
];

const productDetailState = {
  id: null,
  color: null,
  size: null,
  qty: 1,
};

const categoryAliases = {
  Men: ["men", "رجالي", "رجال", "رجاليه", "رجالية"],
  Women: ["women", "نسائي", "نساء", "نسائيه", "نسائية"],
  Kids: ["kids", "أطفال", "اطفال", "طفل", "اطفالي", "طفالي"],
  Accessories: ["accessories", "اكسسوارات", "إكسسوارات", "اكسسوار", "إكسسوار"],
};

function normalizeCategory(input) {
  const raw = (input || "").trim();
  if (!raw) return "";
  const lower = raw.toLowerCase();
  for (const [key, aliases] of Object.entries(categoryAliases)) {
    if (aliases.some((alias) => alias.toLowerCase() === lower)) {
      return key;
    }
  }
  return raw;
}

function normalizeDigits(value) {
  return (value || "")
    .toString()
    .replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))
    .replace(/[۰-۹]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit));
}

function parsePriceInput(value) {
  const normalized = normalizeDigits(value).replace(/,/g, ".").trim();
  return Number(normalized);
}

function hashString(value = "") {
  return value
    .toString()
    .split("")
    .reduce((acc, char) => (acc * 31 + char.charCodeAt(0)) >>> 0, 7);
}

function getProductRatingData(product) {
  const baseHash = hashString(product?.id || product?.name || "");
  const scoreSource =
    typeof product?.rating === "number" ? product.rating : 4 + (baseHash % 90) / 100;
  const score = Math.min(4.9, Math.max(3.9, Number(scoreSource.toFixed ? scoreSource.toFixed(1) : scoreSource)));
  const count =
    Number.isFinite(product?.reviews) && product.reviews > 0
      ? product.reviews
      : 70 + (baseHash % 180);
  return { score: Number(score.toFixed(1)), count };
}

function getProductColors(product) {
  const colors = Array.isArray(product?.colors) ? product.colors.filter(Boolean) : [];
  return colors.length ? colors : ["Espresso", "Sand", "Charcoal"];
}

function getProductSizes(product) {
  const sizes = Array.isArray(product?.sizes) ? product.sizes.filter(Boolean) : [];
  return sizes.length ? sizes : ["XS", "S", "M", "L", "XL"];
}

function getProductImages(product) {
  const list = [];
  if (product?.image) list.push({ type: "img", src: product.image, alt: product.name });
  if (Array.isArray(product?.gallery)) {
    product.gallery.forEach((src) => {
      if (src) list.push({ type: "img", src, alt: product.name });
    });
  }
  const baseHash = hashString(product?.id || product?.name || "");
  while (list.length < 3) {
    const fallback = fallbackGradients[(baseHash + list.length) % fallbackGradients.length];
    list.push({ type: "gradient", gradient: fallback });
  }
  return list.slice(0, 4);
}

function renderStars(score) {
  if (!productStars) return;
  productStars.innerHTML = "";
  const rounded = Math.round(score);
  for (let i = 1; i <= 5; i += 1) {
    const star = document.createElement("span");
    star.className = `star${i <= rounded ? " filled" : ""}`;
    star.textContent = "★";
    productStars.appendChild(star);
  }
}

function renderChipGroup(container, items, selected, onSelect) {
  if (!container) return;
  container.innerHTML = "";
  items.forEach((item) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `chip${item === selected ? " is-active" : ""}`;
    chip.textContent = item;
    chip.addEventListener("click", () => onSelect(item));
    container.appendChild(chip);
  });
}

function setProductMainVisual(item, altText) {
  if (!productMain) return;
  productMain.innerHTML = "";
  if (!item) return;
  if (item.type === "img") {
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = altText || "";
    img.loading = "lazy";
    img.decoding = "async";
    productMain.appendChild(img);
  } else {
    const block = document.createElement("div");
    block.style.background = item.gradient;
    block.style.width = "100%";
    block.style.height = "100%";
    productMain.appendChild(block);
  }
}

function getAuthToken() {
  return localStorage.getItem(storageKeys.authToken) || "";
}

function setAuthToken(token) {
  if (!token) {
    localStorage.removeItem(storageKeys.authToken);
    return;
  }
  localStorage.setItem(storageKeys.authToken, token);
}


async function apiRequest(path, options = {}) {
  const token = getAuthToken();
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(path, {
      ...options,
      headers,
    });
  } catch (error) {
    return { ok: false, status: 0, data: { error: "network" } };
  }

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    return { ok: false, status: response.status, data };
  }
  const data = await response.json().catch(() => ({}));
  return { ok: true, status: response.status, data };
}

async function fetchProducts() {
  const res = await apiRequest("/api/products", { method: "GET" });
  productsCache = res.ok ? res.data : [];
  return productsCache;
}

async function migrateProductsIfNeeded() {
  if (!currentUser || (currentUser.role !== "admin" && currentUser.role !== "management")) {
    return;
  }
  const migrated = localStorage.getItem(storageKeys.productsMigrated);
  if (migrated === "true") return;
  const stored = localStorage.getItem(storageKeys.products);
  if (!stored) return;
  let products = [];
  try {
    products = JSON.parse(stored);
  } catch (error) {
    return;
  }
  if (!Array.isArray(products) || products.length === 0) return;
  const res = await apiRequest("/api/products/migrate", {
    method: "POST",
    body: JSON.stringify({ products }),
  });
  if (res.ok) {
    localStorage.setItem(storageKeys.productsMigrated, "true");
  }
}

async function fetchMe() {
  const token = getAuthToken();
  if (!token) {
    currentUser = null;
    return null;
  }
  const res = await apiRequest("/api/me");
  if (!res.ok) {
    setAuthToken("");
    currentUser = null;
    return null;
  }
  currentUser = res.data;
  return currentUser;
}

function updateAuthUI() {
  const user = currentUser;
  const lang = getLang();
  const map = translations[lang] || translations.en;
    if (authToggle) {
      authToggle.textContent = user ? map["auth.account"] : map["actions.signin"];
    }
  if (authStatus) {
    authStatus.textContent = user
      ? `${map["auth.signedInAs"]} ${user.name}`
      : map["auth.notSignedIn"];
  }
  if (logoutButton) {
    logoutButton.style.display = user ? "inline-flex" : "none";
  }
  const isAdmin = user?.role === "admin";
  const isManagement = user?.role === "management";
  const isStaff = user?.role === "staff";
  if (adminToggle) {
    adminToggle.style.display = isAdmin || isManagement || isStaff ? "inline-flex" : "none";
  }
  if (notifWrap) {
    notifWrap.style.display = isAdmin || isManagement ? "inline-flex" : "none";
  }
  if (tabUsers) {
    tabUsers.style.display = isAdmin ? "inline-flex" : "none";
  }
  if (userRoleFilter) {
    userRoleFilter.style.display = isAdmin ? "inline-flex" : "none";
  }
  if (backupProducts) {
    backupProducts.style.display = isAdmin || isManagement ? "inline-flex" : "none";
  }
  if (restoreProducts) {
    restoreProducts.style.display = isAdmin || isManagement ? "inline-flex" : "none";
  }
  if (tabBackup) {
    tabBackup.style.display = isAdmin || isManagement ? "inline-flex" : "none";
  }
  if (createDbBackup) {
    createDbBackup.style.display = isAdmin || isManagement ? "inline-flex" : "none";
  }
  if (restoreLatestDb) {
    restoreLatestDb.style.display = isAdmin || isManagement ? "inline-flex" : "none";
  }
  applyAdminPermissions();
}

function applyAdminPermissions() {
  const role = currentUser?.role;
  const canEditProducts = role === "admin" || role === "management";
  if (adminForm) {
    adminForm
      .querySelectorAll("input, select, textarea, button")
      .forEach((el) => {
        if (el.type === "button" && el.id === "adminClose") return;
        if (el.type === "submit") {
          el.disabled = !canEditProducts;
        } else {
          el.disabled = !canEditProducts;
        }
      });
  }
}

const defaultProducts = [];

let editingProductId = null;

const translations = {
  en: {
    brand: "Ibra Store",
    "nav.home": "Home",
    "nav.trends": "Trends",
    "nav.categories": "Categories",
    "nav.offers": "Offers",
    "nav.blog": "Blog",
    "actions.signin": "Sign in",
    "actions.cart": "Cart",
    "actions.add": "Add to cart",
    "actions.admin": "Admin",
    "actions.theme": "Dark mode",
    "actions.themeDark": "Dark mode",
    "actions.themeLight": "Light mode",
    "auth.title": "Account access",
    "auth.login": "Sign in",
    "auth.register": "Create account",
    "auth.email": "Email",
    "auth.password": "Password",
    "auth.name": "Full name",
    "auth.loginAction": "Sign in",
    "auth.registerAction": "Create account",
    "auth.logout": "Sign out",
    "auth.account": "Account",
    "auth.signedInAs": "Signed in as",
    "auth.notSignedIn": "Not signed in",
    "auth.invalid": "Invalid email or password.",
    "auth.exists": "Email already exists.",
    "auth.showRegister": "Create new account",
    "auth.showLogin": "Back to sign in",
    "auth.created": "Account created. Please sign in.",
    "auth.banned": "Your account is banned.",
    "auth.serverError": "Something went wrong. Try again.",
    "hero.eyebrow": "Season 2026",
    "hero.title": "Dress up your look",
    "hero.lead":
      "Ibra Store curates bold essentials, tailored fits, and easy layers for everyday life. Built for comfort, stitched for confidence.",
    "hero.primary": "Shop new arrivals",
    "hero.secondary": "Book a fitting",
    "hero.stats.weekly": "Weekly drops",
    "hero.stats.delivery": "Delivery in city",
    "hero.stats.rating": "Customer rating",
    "new.eyebrow": "New arrivals",
    "new.title": "Fresh drops this week",
    "new.viewall": "View all",
    "products.eyebrow": "Best selling",
    "products.title": "Explore all in this week",
    "categories.eyebrow": "Categories",
    "categories.title": "Build your wardrobe",
    "categories.men": "Men",
    "categories.women": "Women",
    "categories.kids": "Kids",
    "categories.accessories": "Accessories",
    "deal.eyebrow": "Today's deal",
    "deal.title": "Made by specialized fabrics",
    "promo.eyebrow": "Premium drop",
    "promo.title": "Made by specialized fabrics",
    "promo.cta": "Shop the drop",
    "products.search": "Search products",
    "products.reset": "Reset",
    "products.category.all": "All categories",
    "products.price.all": "All prices",
    "products.price.under50": "Under $50",
    "products.price.50_100": "$50 - $100",
    "products.price.100_150": "$100 - $150",
    "products.price.150plus": "$150+",
    "product.colors": "Colors",
    "product.sizes": "Sizes",
    "product.qty": "Quantity",
    "product.shipping": "Ships in 2-4 days with easy returns.",
    "product.add": "Add to cart",
    "product.save": "Save for later",
    "product.relatedEyebrow": "You might also like",
    "product.relatedTitle": "Related picks",
    "product.reviews": "reviews",
    "showcase.eyebrow": "Trend picks",
    "showcase.title": "Curated blocks & best sellers",
    "showcase.topSellers": "Top sellers",
    "showcase.newArrivals": "New products",
    "showcase.bannerEyebrow": "Season offer",
    "showcase.bannerTitle": "Summer fashion 50% off",
    "showcase.bannerCta": "Shop now",
    "showcase.featureEyebrow": "Trending",
    "showcase.featureTitle": "Trendy fashion clothes",
    "showcase.featureLead": "Fresh edits, soft tailoring, and modern silhouettes.",
    "showcase.featureCta": "Shop now",
    "showcaseHero.eyebrow": "Trend edit",
    "showcaseHero.title": "Trendy fashion clothes",
    "showcaseHero.lead": "New season collection. Mix layers and build a clean modern look.",
    "showcaseHero.cta": "Shop now",
    "showcaseHero.offerEyebrow": "25% off",
    "showcaseHero.offerTitle": "Everything",
    "showcaseHero.offerCta": "Shop now",
    "showcaseHero.menEyebrow": "New drop",
    "showcaseHero.menTitle": "Men collection",
    "showcaseHero.menCta": "Shop now",
    "promoWide.eyebrow": "Special offer",
    "promoWide.title": "Sale up to 50% off",
    "promoWide.lead": "New winter season fashion collection.",
    "promoWide.cta": "Shop now",
    "services.supportTitle": "24/7 Free Support",
    "services.supportLead": "Online support 24/7",
    "services.moneyTitle": "Money back guarantee",
    "services.moneyLead": "100% secure payment",
    "services.giftTitle": "Special gift cards",
    "services.giftLead": "Give the perfect gift",
    "services.deliveryTitle": "Worldwide shipping",
    "services.deliveryLead": "On order over $99",
    "blog.eyebrow": "Latest Blog Post",
    "blog.title": "Style journal",
    "blog.card1": "Lookbook: soft tailoring layers",
    "blog.card2": "Street to studio essentials",
    "blog.card3": "Accessories that lift a look",
    "blog.read": "Read more",
    "collections.eyebrow": "Collections",
    "collections.title": "Build your wardrobe in layers.",
    "collections.lead":
      "Mix textures, tones, and silhouettes. Our editors pair street-ready basics with elevated staples, so you can stack looks without the effort.",
    "collections.pills.essentials": "Everyday essentials",
    "collections.pills.tailored": "City tailored",
    "collections.pills.weekend": "Weekend ease",
    "collections.pills.statement": "Statement pieces",
    "collections.cards.minimal": "Minimal neutrals",
    "collections.cards.minimalText": "Clean lines, soft structure.",
    "collections.cards.color": "Color charge",
    "collections.cards.colorText": "Bright, bold, and balanced.",
    "collections.cards.soft": "Soft tailoring",
    "collections.cards.softText": "Blazers, trousers, and sharp edges.",
    "stories.eyebrow": "Why Ibra Store",
    "stories.title": "Designed in motion, crafted to last.",
    "stories.lead":
      "We source durable fabrics, emphasize tailored comfort, and build every collection with a stylist on call. Expect pieces that stay sharp, wash after wash.",
    "stories.stats.repeat": "Repeat customers",
    "stories.stats.exchange": "Fit exchange",
    "stories.stats.studios": "Global studios",
    "contact.eyebrow": "Personal styling",
    "contact.title": "Need help building a look?",
    "contact.lead":
      "Book a 15-minute styling session and get a custom edit of the pieces that fit your style and budget.",
    "form.name": "Name",
    "form.email": "Email",
    "form.submit": "Reserve a slot",
    "footer.tagline": "Modern clothing, curated daily.",
    "footer.shipping": "Shipping",
    "footer.returns": "Returns",
    "footer.care": "Care guide",
    "footer.instagram": "Instagram",
    "cart.title": "Your cart",
    "cart.subtotal": "Subtotal",
    "cart.checkout": "Checkout",
    "cart.empty": "Your cart is empty.",
    "cart.remove": "Remove",
    "payment.title": "Payment method",
    "payment.vodafone": "Vodafone Cash",
    "payment.instapay": "InstaPay",
    "payment.wallets": "Mobile Wallets (Egypt)",
    "payment.confirm": "Confirm order",
    "payment.instructions": "Transfer instructions",
    "payment.toNumber": "Send to number",
    "payment.amount": "Amount",
    "payment.copyNumber": "Copy number",
    "payment.copyAmount": "Copy amount",
    "payment.note":
      "Open your wallet app, send the exact amount, then share the receipt with us.",
    "payment.name": "Your name",
    "payment.phone": "Your phone",
    "payment.sender": "Sender wallet number",
    "payment.submit": "Submit receipt",
    "payment.saved": "Receipt sent. We'll verify your transfer soon.",
    "admin.title": "Product manager",
    "admin.sku": "SKU / Code",
    "admin.name": "Product name",
    "admin.category": "Category",
    "admin.price": "Price",
    "admin.image": "Image URL (optional)",
    "admin.upload": "Or upload image from device",
    "admin.note": "Short description",
    "admin.add": "Add product",
    "admin.stock": "Stock",
    "admin.lowStock": "Low stock alert at",
    "admin.alerts": "Inventory alerts",
    "admin.stockLabel": "Stock",
    "admin.thresholdLabel": "Alert at",
    "admin.reportProducts": "Products report",
    "admin.print": "Print",
    "admin.colSku": "SKU",
    "admin.colName": "Name",
    "admin.colCategory": "Category",
    "admin.colPrice": "Price",
    "admin.colStock": "Stock",
    "admin.colThreshold": "Alert at",
    "admin.colWholesale": "Wholesale",
    "admin.colRetail": "Retail",
    "admin.colProfit": "Profit",
    "admin.lowStockTag": "Low stock",
    "admin.noAlerts": "No low-stock alerts.",
    "admin.inventory": "Inventory report",
    "admin.exportPdf": "Export PDF",
    "admin.inventoryEmpty": "No products to report.",
    "admin.inventoryHeader": "Inventory report",
    "admin.tab.products": "Products",
    "admin.tab.inventory": "Inventory",
    "admin.tab.alerts": "Alerts",
    "admin.tab.alertsLabel": "Alerts",
    "admin.tab.users": "Users",
    "admin.tab.backup": "Backup",
    "admin.backupTab": "Backup",
    "admin.restoreLatest": "Restore latest",
    "admin.backupLogs": "Backup logs",
    "admin.backupEmpty": "No backups found.",
    "admin.backupLogEmpty": "No backup actions yet.",
    "admin.backupSize": "Size",
    "admin.backupCreated": "Created",
    "admin.backupRestore": "Restore",
    "admin.usersAll": "All roles",
    "admin.roleLog": "Role change log",
    "admin.roleLogEmpty": "No role changes yet.",
    "admin.inventorySearch": "Search product",
    "admin.inventoryAll": "All categories",
    "admin.inventoryStockAll": "All stock",
    "admin.inventoryStockLow": "Low stock only",
    "admin.inventoryStockOut": "Out of stock",
    "admin.backup": "Backup",
    "admin.restore": "Restore",
    "admin.backupDone": "Backup file downloaded.",
    "admin.restoreDone": "Restore completed.",
    "admin.restoreFailed": "Restore failed. Check the file.",
    "admin.restoreConfirmReplace": "This will replace existing data. Continue?",
    "admin.restoreConfirmMerge": "This will merge with existing data. Continue?",
    "admin.backupDb": "Backup database",
    "admin.restoreDb": "Restore database",
    "admin.restoreDbConfirm": "This will replace the entire database. Continue?",
    "admin.restoreDbDone": "Database restored. Please refresh the page.",
    "admin.wholesale": "Wholesale",
    "admin.retail": "Retail",
    "admin.profit": "Profit",
    "admin.save": "Save",
    "admin.edit": "Edit",
    "admin.update": "Update product",
    "admin.delete": "Delete",
    "admin.payments": "Payment submissions",
    "admin.users": "Users",
    "admin.ban": "Ban",
    "admin.unban": "Unban",
    "admin.banned": "Banned",
    "alert.thanks": "Thanks! We will reach out with available styling slots.",
    "alert.checkout": "Your order details were prepared. You can send them now.",
    "alert.empty": "Please add items to your cart first.",
  },
  ar: {
    brand: "متجر إبرا",
    "nav.home": "الرئيسية",
    "nav.trends": "الرائج",
    "nav.categories": "التصنيفات",
    "nav.offers": "العروض",
    "nav.blog": "المدونة",
    "actions.signin": "تسجيل الدخول",
    "actions.cart": "السلة",
    "actions.add": "أضف إلى السلة",
    "actions.admin": "الإدارة",
    "actions.theme": "الوضع الداكن",
    "actions.themeDark": "الوضع الداكن",
    "actions.themeLight": "الوضع الفاتح",
    "auth.title": "حساب المستخدم",
    "auth.login": "تسجيل الدخول",
    "auth.register": "إنشاء حساب",
    "auth.email": "البريد الإلكتروني",
    "auth.password": "كلمة المرور",
    "auth.name": "الاسم الكامل",
    "auth.loginAction": "دخول",
    "auth.registerAction": "إنشاء حساب",
    "auth.logout": "تسجيل الخروج",
    "auth.account": "الحساب",
    "auth.signedInAs": "مسجل باسم",
    "auth.notSignedIn": "غير مسجل",
    "auth.invalid": "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
    "auth.exists": "البريد الإلكتروني مستخدم بالفعل.",
    "auth.showRegister": "إنشاء حساب جديد",
    "auth.showLogin": "العودة لتسجيل الدخول",
    "auth.created": "تم إنشاء الحساب. سجل الدخول الآن.",
    "auth.banned": "حسابك محظور.",
    "auth.serverError": "حدث خطأ. حاول مرة أخرى.",
    "hero.eyebrow": "موسم ٢٠٢٦",
    "hero.title": "ارتقِ بإطلالتك",
    "hero.lead":
      "متجر إبرا يختار الأساسيات الجريئة والقصّات المتقنة والطبقات السهلة للحياة اليومية. راحة تدوم، وأناقة تثبت.",
    "hero.primary": "تسوق الجديد",
    "hero.secondary": "احجز جلسة قياس",
    "hero.stats.weekly": "إصدارات أسبوعية",
    "hero.stats.delivery": "توصيل داخل المدينة",
    "hero.stats.rating": "تقييم العملاء",
    "new.eyebrow": "وصل حديثًا",
    "new.title": "إضافات جديدة هذا الأسبوع",
    "new.viewall": "عرض الكل",
    "products.eyebrow": "الأكثر مبيعًا",
    "products.title": "استكشف أحدث اختيارات الأسبوع",
    "categories.eyebrow": "التصنيفات",
    "categories.title": "ابنِ خزانة ملابسك",
    "categories.men": "رجالي",
    "categories.women": "نسائي",
    "categories.kids": "أطفال",
    "categories.accessories": "إكسسوارات",
    "deal.eyebrow": "عرض اليوم",
    "deal.title": "مصنوع بخامات متخصصة",
    "promo.eyebrow": "إصدار مميز",
    "promo.title": "مصنوع بخامات متخصصة",
    "promo.cta": "تسوق الإصدار",
    "products.search": "ابحث عن منتج",
    "products.reset": "إعادة ضبط",
    "products.category.all": "كل الفئات",
    "products.price.all": "كل الأسعار",
    "products.price.under50": "أقل من 50$",
    "products.price.50_100": "50$ - 100$",
    "products.price.100_150": "100$ - 150$",
    "products.price.150plus": "150$+",
    "product.colors": "الألوان",
    "product.sizes": "المقاسات",
    "product.qty": "الكمية",
    "product.shipping": "يشحن خلال ٢-٤ أيام مع سهولة الإرجاع.",
    "product.add": "أضف للسلة",
    "product.save": "احفظ لاحقًا",
    "product.relatedEyebrow": "قد يعجبك أيضًا",
    "product.relatedTitle": "اختيارات مشابهة",
    "product.reviews": "تقييم",
    "showcase.eyebrow": "اختيارات رائجة",
    "showcase.title": "تقسيمات ومنتجات مميزة",
    "showcase.topSellers": "الأكثر مبيعًا",
    "showcase.newArrivals": "وصل حديثًا",
    "showcase.bannerEyebrow": "عرض الموسم",
    "showcase.bannerTitle": "موضة الصيف بخصم 50%",
    "showcase.bannerCta": "تسوق الآن",
    "showcase.featureEyebrow": "رائج الآن",
    "showcase.featureTitle": "صيحات أزياء عصرية",
    "showcase.featureLead": "اختيارات جديدة وقصّات ناعمة وإطلالات حديثة.",
    "showcase.featureCta": "تسوق الآن",
    "showcaseHero.eyebrow": "اختيارات رائجة",
    "showcaseHero.title": "صيحات أزياء عصرية",
    "showcaseHero.lead": "مجموعة الموسم الجديدة مع طبقات وإطلالات بسيطة.",
    "showcaseHero.cta": "تسوق الآن",
    "showcaseHero.offerEyebrow": "خصم 25%",
    "showcaseHero.offerTitle": "على كل شيء",
    "showcaseHero.offerCta": "تسوق الآن",
    "showcaseHero.menEyebrow": "إصدار جديد",
    "showcaseHero.menTitle": "مجموعة رجالي",
    "showcaseHero.menCta": "تسوق الآن",
    "promoWide.eyebrow": "عرض خاص",
    "promoWide.title": "خصم حتى 50%",
    "promoWide.lead": "تشكيلة موسم الشتاء الجديدة.",
    "promoWide.cta": "تسوق الآن",
    "services.supportTitle": "دعم 24/7",
    "services.supportLead": "خدمة أونلاين طوال اليوم",
    "services.moneyTitle": "ضمان استرجاع",
    "services.moneyLead": "دفع آمن 100%",
    "services.giftTitle": "بطاقات هدايا",
    "services.giftLead": "قدّم الهدية المثالية",
    "services.deliveryTitle": "شحن عالمي",
    "services.deliveryLead": "على الطلبات فوق 99$",
    "blog.eyebrow": "آخر المقالات",
    "blog.title": "مجلة الأناقة",
    "blog.card1": "لوك بوك: طبقات ناعمة",
    "blog.card2": "أساسيات من الشارع للاستوديو",
    "blog.card3": "إكسسوارات ترفع الإطلالة",
    "blog.read": "اقرأ المزيد",
    "collections.eyebrow": "التشكيلات",
    "collections.title": "ابنِ خزانة ملابسك على طبقات.",
    "collections.lead":
      "امزج القوام والألوان والقصّات. محررونا ينسقون الأساسيات العملية مع القطع الراقية لتكوين إطلالة متوازنة بسهولة.",
    "collections.pills.essentials": "أساسيات يومية",
    "collections.pills.tailored": "تفصيل حضري",
    "collections.pills.weekend": "راحة نهاية الأسبوع",
    "collections.pills.statement": "قطع مميزة",
    "collections.cards.minimal": "حياد بسيط",
    "collections.cards.minimalText": "خطوط نظيفة وبنية ناعمة.",
    "collections.cards.color": "طاقة اللون",
    "collections.cards.colorText": "جريء ومشرق ومتوازن.",
    "collections.cards.soft": "تفصيل ناعم",
    "collections.cards.softText": "بليزر وبناطيل وحواف حادة.",
    "stories.eyebrow": "لماذا متجر إبرا",
    "stories.title": "مصمم للحركة، مصنوع ليدوم.",
    "stories.lead":
      "نختار أقمشة متينة ونركز على الراحة الدقيقة، ونبني كل مجموعة مع خبير تنسيق. قطع تبقى متألقة بعد كل غسلة.",
    "stories.stats.repeat": "عملاء متكررون",
    "stories.stats.exchange": "تبديل المقاس",
    "stories.stats.studios": "استوديو عالمي",
    "contact.eyebrow": "تنسيق شخصي",
    "contact.title": "هل تحتاج مساعدة لبناء إطلالة؟",
    "contact.lead":
      "احجز جلسة تنسيق لمدة 15 دقيقة واحصل على اختيار مخصص يلائم ذوقك وميزانيتك.",
    "form.name": "الاسم",
    "form.email": "البريد الإلكتروني",
    "form.submit": "احجز موعدًا",
    "footer.tagline": "ملابس عصرية، مختارة يوميًا.",
    "footer.shipping": "الشحن",
    "footer.returns": "الإرجاع",
    "footer.care": "دليل العناية",
    "footer.instagram": "إنستغرام",
    "cart.title": "سلة التسوق",
    "cart.subtotal": "الإجمالي",
    "cart.checkout": "إتمام الطلب",
    "cart.empty": "السلة فارغة.",
    "cart.remove": "حذف",
    "payment.title": "طريقة الدفع",
    "payment.vodafone": "فودافون كاش",
    "payment.instapay": "إنستا باي",
    "payment.wallets": "المحافظ الإلكترونية (مصر)",
    "payment.confirm": "تأكيد الطلب",
    "payment.instructions": "تعليمات التحويل",
    "payment.toNumber": "حوّل على الرقم",
    "payment.amount": "المبلغ",
    "payment.copyNumber": "نسخ الرقم",
    "payment.copyAmount": "نسخ المبلغ",
    "payment.note": "افتح تطبيق المحفظة وحوّل نفس المبلغ ثم شاركنا الإيصال.",
    "payment.name": "الاسم",
    "payment.phone": "رقمك",
    "payment.sender": "رقم المحفظة المحول منها",
    "payment.submit": "إرسال الإيصال",
    "payment.saved": "تم إرسال الإيصال. سنراجع التحويل قريبًا.",
    "admin.title": "إدارة المنتجات",
    "admin.sku": "الكود الداخلي",
    "admin.name": "اسم المنتج",
    "admin.category": "الفئة",
    "admin.price": "السعر",
    "admin.image": "رابط الصورة (اختياري)",
    "admin.upload": "أو ارفع صورة من الجهاز",
    "admin.note": "وصف قصير",
    "admin.add": "إضافة المنتج",
    "admin.stock": "المخزون",
    "admin.lowStock": "تنبيه عند وصول المخزون إلى",
    "admin.alerts": "تنبيهات المخزون",
    "admin.stockLabel": "المخزون",
    "admin.thresholdLabel": "تنبيه عند",
    "admin.reportProducts": "تقرير المنتجات",
    "admin.print": "طباعة",
    "admin.colSku": "الكود",
    "admin.colName": "الاسم",
    "admin.colCategory": "التصنيف",
    "admin.colPrice": "السعر",
    "admin.colStock": "المخزون",
    "admin.colThreshold": "تنبيه عند",
    "admin.colWholesale": "سعر الجملة",
    "admin.colRetail": "سعر البيع",
    "admin.colProfit": "الربح",
    "admin.lowStockTag": "مخزون منخفض",
    "admin.noAlerts": "لا توجد تنبيهات مخزون.",
    "admin.inventory": "تقرير الجرد",
    "admin.exportPdf": "تصدير PDF",
    "admin.inventoryEmpty": "لا توجد منتجات لعرضها.",
    "admin.inventoryHeader": "تقرير الجرد",
    "admin.tab.products": "المنتجات",
    "admin.tab.inventory": "المخزون",
    "admin.tab.alerts": "تنبيهات",
    "admin.tab.alertsLabel": "تنبيهات",
    "admin.tab.users": "المستخدمون",
    "admin.tab.backup": "النسخ الاحتياطي",
    "admin.backupTab": "النسخ الاحتياطي",
    "admin.restoreLatest": "استعادة آخر نسخة",
    "admin.backupLogs": "سجل النسخ والاستعادة",
    "admin.backupEmpty": "لا توجد نسخ احتياطية.",
    "admin.backupLogEmpty": "لا توجد عمليات بعد.",
    "admin.backupSize": "الحجم",
    "admin.backupCreated": "تاريخ الإنشاء",
    "admin.backupRestore": "استعادة",
    "admin.usersAll": "كل الصلاحيات",
    "admin.roleLog": "سجل تغييرات الصلاحيات",
    "admin.roleLogEmpty": "لا توجد تغييرات بعد.",
    "admin.inventorySearch": "ابحث عن منتج",
    "admin.inventoryAll": "كل الفئات",
    "admin.inventoryStockAll": "كل المخزون",
    "admin.inventoryStockLow": "المخزون المنخفض فقط",
    "admin.inventoryStockOut": "نفاد المخزون",
    "admin.backup": "نسخة احتياطية",
    "admin.restore": "استعادة",
    "admin.backupDone": "تم تنزيل النسخة الاحتياطية.",
    "admin.restoreDone": "تمت الاستعادة.",
    "admin.restoreFailed": "فشلت الاستعادة. تأكد من الملف.",
    "admin.restoreConfirmReplace": "سيتم استبدال البيانات الحالية. هل تريد المتابعة؟",
    "admin.restoreConfirmMerge": "سيتم دمج البيانات مع الحالية. هل تريد المتابعة؟",
    "admin.backupDb": "نسخة كاملة للداتا",
    "admin.restoreDb": "استعادة الداتا",
    "admin.restoreDbConfirm": "سيتم استبدال قاعدة البيانات بالكامل. هل تريد المتابعة؟",
    "admin.restoreDbDone": "تمت الاستعادة. يرجى تحديث الصفحة.",
    "admin.wholesale": "سعر الجملة",
    "admin.retail": "سعر البيع",
    "admin.profit": "الربح",
    "admin.save": "حفظ",
    "admin.edit": "تعديل",
    "admin.update": "تحديث المنتج",
    "admin.delete": "حذف",
    "admin.payments": "إيصالات التحويل",
    "admin.users": "المستخدمون",
    "admin.ban": "حظر",
    "admin.unban": "إلغاء الحظر",
    "admin.banned": "محظور",
    "alert.thanks": "شكرًا لك! سنرسل لك مواعيد التنسيق المتاحة قريبًا.",
    "alert.checkout": "تم تجهيز تفاصيل طلبك. يمكنك إرسالها الآن.",
    "alert.empty": "من فضلك أضف منتجات للسلة أولاً.",
  },
};

function getSystemLang() {
  const navLang = (navigator.language || "en").toLowerCase();
  return navLang.startsWith("ar") ? "ar" : "en";
}

function getLang() {
  return localStorage.getItem(storageKeys.lang) || getSystemLang();
}

function setLang(lang) {
  localStorage.setItem(storageKeys.lang, lang);
  applyTranslations(lang);
}

function getSystemTheme() {
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getTheme() {
  return localStorage.getItem(storageKeys.theme) || getSystemTheme();
}

function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  const lang = getLang();
  const map = translations[lang] || translations.en;
  if (themeToggle) {
    themeToggle.textContent = theme === "dark" ? "🌙" : "☀️";
  }
}

function setTheme(theme) {
  localStorage.setItem(storageKeys.theme, theme);
  applyTheme(theme);
}

function applyTranslations(lang) {
  const map = translations[lang] || translations.en;
  document.documentElement.classList.add("no-transition");
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (map[key]) {
      el.textContent = map[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (map[key]) {
      el.setAttribute("placeholder", map[key]);
    }
  });

  if (langToggle) {
    langToggle.textContent = lang === "ar" ? "E" : "AR";
  }

  const theme = getTheme();
  if (themeToggle) {
    themeToggle.textContent = theme === "dark" ? "🌙" : "☀️";
  }

  renderFilters();
  renderProducts();
  renderHighlights();
  renderShowcase();
  updateShowcaseFeatureTheme();
  renderCart();
  renderAdminList();
  renderStockAlerts();
  renderInventoryReport();
  renderPaymentList();
  updateAuthUI();
  renderUserList();
  renderBackupList();
  renderBackupLogs();
  requestAnimationFrame(() => {
    document.documentElement.classList.remove("no-transition");
    const page = document.querySelector(".page");
    if (!page) return;
    page.classList.remove("lang-pulse");
    void page.offsetWidth;
    page.classList.add("lang-pulse");
    window.setTimeout(() => page.classList.remove("lang-pulse"), 480);
  });
}

function loadProducts() {
  return productsCache;
}

function saveProducts(products) {
  productsCache = products;
}

function loadCart() {
  const stored = localStorage.getItem(storageKeys.cart);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (error) {
      return [];
    }
  }
  return [];
}

function saveCart(cart) {
  localStorage.setItem(storageKeys.cart, JSON.stringify(cart));
}

function loadPayments() {
  const stored = localStorage.getItem(storageKeys.payments);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (error) {
      return [];
    }
  }
  return [];
}

function savePayments(payments) {
  localStorage.setItem(storageKeys.payments, JSON.stringify(payments));
}

function formatPrice(value) {
  return `${value.toFixed(0)} ج.م`;
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes)) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let index = 0;
  while (value >= 1024 && index < units.length - 1) {
    value /= 1024;
    index += 1;
  }
  return `${value.toFixed(value >= 10 || index === 0 ? 0 : 1)} ${units[index]}`;
}

function getSelectedPayment() {
  const selected = document.querySelector('input[name="paymentMethod"]:checked');
  return selected ? selected.value : "vodafone";
}

function getPaymentLabel(method, lang) {
  const map = translations[lang] || translations.en;
  if (method === "instapay") return map["payment.instapay"];
  if (method === "wallet") return map["payment.wallets"];
  return map["payment.vodafone"];
}

function buildOrderMessage(lang) {
  const map = translations[lang] || translations.en;
  const cart = loadCart();
  const products = loadProducts();
  if (cart.length === 0) return { text: "", total: 0 };

  let total = 0;
  const lines = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    if (!product) return null;
    total += product.price * item.qty;
    return `${item.qty}x ${product.name} - ${formatPrice(product.price * item.qty)}`;
  }).filter(Boolean);

  const paymentMethod = getPaymentLabel(getSelectedPayment(), lang);
  lines.unshift(`${map["cart.title"]}:`);
  lines.push(`${map["cart.subtotal"]}: ${formatPrice(total)}`);
  lines.push(`${map["payment.title"]}: ${paymentMethod}`);
  return { text: lines.join("\n"), total };
}

function renderFilters() {
  if (!categoryFilter || !priceFilter) return;
  const lang = getLang();
  const map = translations[lang] || translations.en;
  const products = loadProducts();
  const baseCategories = ["Men", "Women", "Kids", "Accessories"];
  const categories = [
    map["products.category.all"],
    ...new Set([...baseCategories, ...products.map((product) => product.category)]),
  ];

  const currentCategory = categoryFilter.value || "all";
  categoryFilter.innerHTML = "";
  categories.forEach((category, index) => {
    const option = document.createElement("option");
    option.value = index === 0 ? "all" : category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
  categoryFilter.value = currentCategory;

  const priceOptions = [
    { value: "all", label: map["products.price.all"] },
    { value: "under50", label: map["products.price.under50"] },
    { value: "50_100", label: map["products.price.50_100"] },
    { value: "100_150", label: map["products.price.100_150"] },
    { value: "150plus", label: map["products.price.150plus"] },
  ];

  priceFilter.innerHTML = "";
  priceOptions.forEach((optionData) => {
    const option = document.createElement("option");
    option.value = optionData.value;
    option.textContent = optionData.label;
    priceFilter.appendChild(option);
  });
}

function matchesPriceFilter(product, filter) {
  if (filter === "under50") return product.price < 50;
  if (filter === "50_100") return product.price >= 50 && product.price <= 100;
  if (filter === "100_150") return product.price > 100 && product.price <= 150;
  if (filter === "150plus") return product.price > 150;
  return true;
}

function renderProductSuggestions(product) {
  if (!productSuggestions) return;
  const lang = getLang();
  const map = translations[lang] || translations.en;
  const products = loadProducts().filter((item) => item.id !== product.id);
  const related = products.filter((item) => item.category === product.category).slice(0, 4);
  products.forEach((item) => {
    if (related.length >= 4) return;
    if (item.id !== product.id && !related.includes(item)) related.push(item);
  });

  productSuggestions.innerHTML = "";
  related.slice(0, 4).forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "product";
    if (item.id) card.dataset.productId = item.id;
    card.addEventListener("click", () => openProductDetail(item.id));

    const media = document.createElement("div");
    media.className = "product-media";
    if (item.image) {
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.name;
      img.loading = "lazy";
      img.decoding = "async";
      media.appendChild(img);
    } else {
      media.style.background = fallbackGradients[index % fallbackGradients.length];
    }

    const info = document.createElement("div");
    info.className = "product-info";

    const title = document.createElement("h3");
    title.textContent = item.name;

    const note = document.createElement("p");
    note.className = "product-note";
    note.textContent = item.note || "";

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = formatPrice(item.price);

    const addButton = document.createElement("button");
    addButton.className = "add";
    addButton.textContent = map["actions.add"];
    addButton.addEventListener("click", (event) => {
      event.stopPropagation();
      addToCart(item.id);
    });

    info.appendChild(title);
    if (item.note) info.appendChild(note);
    info.appendChild(price);
    info.appendChild(addButton);

    card.appendChild(media);
    card.appendChild(info);
    productSuggestions.appendChild(card);
  });
}

function openProductDetail(productId) {
  const products = loadProducts();
  const product = products.find((item) => item.id === productId);
  if (!product || !productPanel || !overlay) return;

  const lang = getLang();
  const map = translations[lang] || translations.en;

  productDetailState.id = productId;
  productDetailState.qty = 1;

  const colors = getProductColors(product);
  const sizes = getProductSizes(product);
  productDetailState.color = colors[0] || null;
  productDetailState.size = sizes[0] || null;

  if (productCategoryEl) productCategoryEl.textContent = product.category || "";
  if (productTitleEl) productTitleEl.textContent = product.name || "";
  if (productNoteEl) productNoteEl.textContent = product.note || "";
  if (productPriceEl) productPriceEl.textContent = formatPrice(product.price);
  if (productShipping) productShipping.textContent = map["product.shipping"] || "";
  productPanel.setAttribute("aria-hidden", "false");

  const rating = getProductRatingData(product);
  if (productRatingValue) productRatingValue.textContent = rating.score.toFixed(1);
  if (productRatingCount)
    productRatingCount.textContent = `(${rating.count} ${map["product.reviews"] || "reviews"})`;
  renderStars(rating.score);

  const setColor = (value) => {
    productDetailState.color = value;
    renderChipGroup(productColorsEl, colors, productDetailState.color, setColor);
  };
  const setSize = (value) => {
    productDetailState.size = value;
    renderChipGroup(productSizesEl, sizes, productDetailState.size, setSize);
  };
  setColor(productDetailState.color);
  setSize(productDetailState.size);

  productQtyValue.textContent = productDetailState.qty;

  const images = getProductImages(product);
  setProductMainVisual(images[0], product.name);
  if (productThumbs) {
    productThumbs.innerHTML = "";
    images.forEach((image, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `thumb${index === 0 ? " is-active" : ""}`;
      if (image.type === "img") {
        const img = document.createElement("img");
        img.src = image.src;
        img.alt = product.name;
        img.loading = "lazy";
        img.decoding = "async";
        btn.appendChild(img);
      } else {
        const block = document.createElement("div");
        block.className = "thumb-fallback";
        block.style.background = image.gradient;
        btn.appendChild(block);
      }
      btn.addEventListener("click", () => {
        productThumbs.querySelectorAll(".thumb").forEach((el) => el.classList.remove("is-active"));
        btn.classList.add("is-active");
        setProductMainVisual(image, product.name);
      });
      productThumbs.appendChild(btn);
    });
  }

  productPanel.classList.add("show");
  overlay.classList.add("show");
  document.body.classList.add("modal-open");

  renderProductSuggestions(product);
}

function closeProductPanel() {
  if (productPanel) productPanel.classList.remove("show");
  productPanel?.setAttribute("aria-hidden", "true");
  maybeCloseOverlay();
}

function renderProducts() {
  if (!productGrid) return;
  const products = loadProducts();
  const searchTerm = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const price = priceFilter.value;
  const lang = getLang();
  const map = translations[lang] || translations.en;

  const filtered = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      (product.note || "").toLowerCase().includes(searchTerm) ||
      (product.sku || "").toLowerCase().includes(searchTerm);
    const matchesCategory = category === "all" || product.category === category;
    const matchesPrice = matchesPriceFilter(product, price);
    return matchesSearch && matchesCategory && matchesPrice;
  });

  productGrid.innerHTML = "";

  filtered.forEach((product, index) => {
    const card = document.createElement("article");
    card.className = "product";
    if (product.id) card.dataset.productId = product.id;
    card.addEventListener("click", () => openProductDetail(product.id));

    const media = document.createElement("div");
    media.className = "product-media";
    if (product.image) {
      const img = document.createElement("img");
      img.src = product.image;
      img.alt = product.name;
      img.loading = "lazy";
      img.decoding = "async";
      img.fetchPriority = "low";
      media.appendChild(img);
    } else {
      media.style.background = fallbackGradients[index % fallbackGradients.length];
    }

    const info = document.createElement("div");
    info.className = "product-info";

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = product.tag || map["products.eyebrow"];

    const title = document.createElement("h3");
    title.textContent = product.name;

    const note = document.createElement("p");
    note.className = "product-note";
    note.textContent = product.note || "";

    const priceEl = document.createElement("p");
    priceEl.className = "price";
    priceEl.textContent = formatPrice(product.price);

    const addButton = document.createElement("button");
    addButton.className = "add";
    addButton.textContent = map["actions.add"];
    addButton.addEventListener("click", (event) => {
      event.stopPropagation();
      addToCart(product.id);
    });

    info.appendChild(tag);
    info.appendChild(title);
    if (product.note) info.appendChild(note);
    info.appendChild(priceEl);
    info.appendChild(addButton);

    card.appendChild(media);
    card.appendChild(info);

    productGrid.appendChild(card);
  });
}

function renderShowcaseMiniList(container, products) {
  if (!container) return;
  container.innerHTML = "";
  products.forEach((product, index) => {
    const item = document.createElement("div");
    item.className = "mini-item";
    if (product.id) item.dataset.productId = product.id;
    item.addEventListener("click", () => openProductDetail(product.id));

    const thumb = document.createElement("div");
    thumb.className = "mini-thumb";
    if (product.image) {
      const img = document.createElement("img");
      img.src = product.image;
      img.alt = product.name;
      img.loading = "lazy";
      img.decoding = "async";
      thumb.appendChild(img);
    } else {
      thumb.style.background = fallbackGradients[index % fallbackGradients.length];
    }

    const meta = document.createElement("div");
    meta.className = "mini-meta";
    const title = document.createElement("h5");
    title.textContent = product.name;
    const price = document.createElement("p");
    price.className = "price";
    price.textContent = formatPrice(product.price);
    meta.appendChild(title);
    meta.appendChild(price);

    item.appendChild(thumb);
    item.appendChild(meta);
    container.appendChild(item);
  });
}

function renderShowcaseGrid(products) {
  if (!showcaseGrid) return;
  const lang = getLang();
  const map = translations[lang] || translations.en;
  showcaseGrid.innerHTML = "";

  const filtered =
    showcaseCategoryFilter === "all"
      ? products
      : products.filter((product) => product.category === showcaseCategoryFilter);

  filtered.forEach((product, index) => {
    const card = document.createElement("article");
    card.className = "product";
    if (product.id) card.dataset.productId = product.id;
    card.addEventListener("click", () => openProductDetail(product.id));

    const media = document.createElement("div");
    media.className = "product-media";
    if (product.image) {
      const img = document.createElement("img");
      img.src = product.image;
      img.alt = product.name;
      img.loading = "lazy";
      img.decoding = "async";
      media.appendChild(img);
    } else {
      media.style.background = fallbackGradients[index % fallbackGradients.length];
    }

    const info = document.createElement("div");
    info.className = "product-info";

    const title = document.createElement("h3");
    title.textContent = product.name;

    const priceEl = document.createElement("p");
    priceEl.className = "price";
    priceEl.textContent = formatPrice(product.price);

    const addButton = document.createElement("button");
    addButton.className = "add";
    addButton.textContent = map["actions.add"];
    addButton.addEventListener("click", (event) => {
      event.stopPropagation();
      addToCart(product.id);
    });

    info.appendChild(title);
    info.appendChild(priceEl);
    info.appendChild(addButton);

    card.appendChild(media);
    card.appendChild(info);
    showcaseGrid.appendChild(card);
  });
}

function renderShowcaseFeatures(products) {
  if (!showcaseFeatureSmallA) return;
  const lang = getLang();
  const map = translations[lang] || translations.en;
  const product = products[1];
  if (!product) return;
  showcaseFeatureSmallA.innerHTML = "";
  showcaseFeatureSmallA.style.backgroundImage = product.image
    ? `linear-gradient(120deg, rgba(44, 30, 20, 0.55), rgba(44, 30, 20, 0)), url("${product.image}")`
    : fallbackGradients[1 % fallbackGradients.length];
  showcaseFeatureSmallA.style.color = "#fdf8f3";

  const eyebrow = document.createElement("p");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = product.category || "";
  const title = document.createElement("h3");
  title.textContent = product.name;
  const button = document.createElement("button");
  button.className = "ghost";
  button.textContent = map["showcase.bannerCta"] || "Shop";
  button.addEventListener("click", () => openProductDetail(product.id));

  showcaseFeatureSmallA.appendChild(eyebrow);
  showcaseFeatureSmallA.appendChild(title);
  showcaseFeatureSmallA.appendChild(button);
}

function renderShowcase() {
  const products = loadProducts();
  if (!products.length) return;
  const top = products.slice(0, 4);
  const newest = products.slice(4, 8);
  const grid = products.slice(0, 8);
  if (showcaseFeatureLarge && products[0]?.image) {
    showcaseFeatureLarge.dataset.image = products[0].image;
  }
  renderShowcaseMiniList(showcaseTop, top);
  renderShowcaseMiniList(showcaseNew, newest);
  renderShowcaseGrid(grid);
  renderShowcaseFeatures(products);
}

function renderHighlights() {
  if (!highlightGrid) return;
  const products = loadProducts().slice(0, 4);
  const lang = getLang();
  const map = translations[lang] || translations.en;

  highlightGrid.innerHTML = "";
  products.forEach((product, index) => {
    const card = document.createElement("article");
    card.className = "product";
    if (product.id) card.dataset.productId = product.id;
    card.addEventListener("click", () => openProductDetail(product.id));

    const media = document.createElement("div");
    media.className = "product-media";
    if (product.image) {
      const img = document.createElement("img");
      img.src = product.image;
      img.alt = product.name;
      img.loading = "lazy";
      img.decoding = "async";
      img.fetchPriority = "low";
      media.appendChild(img);
    } else {
      media.style.background = fallbackGradients[index % fallbackGradients.length];
    }

    const info = document.createElement("div");
    info.className = "product-info";

    const title = document.createElement("h3");
    title.textContent = product.name;

    const priceEl = document.createElement("p");
    priceEl.className = "price";
    priceEl.textContent = formatPrice(product.price);

    const addButton = document.createElement("button");
    addButton.className = "add";
    addButton.textContent = map["actions.add"];
    addButton.addEventListener("click", (event) => {
      event.stopPropagation();
      addToCart(product.id);
    });

    info.appendChild(title);
    info.appendChild(priceEl);
    info.appendChild(addButton);

    card.appendChild(media);
    card.appendChild(info);

    highlightGrid.appendChild(card);
  });
}

function updateShowcaseFeatureTheme() {
  if (!showcaseFeatureLarge) return;
  const image = showcaseFeatureLarge.dataset.image;
  if (image) {
    showcaseFeatureLarge.style.backgroundImage = `linear-gradient(120deg, rgba(44, 30, 20, 0.55), rgba(44, 30, 20, 0)), url("${image}")`;
  }
}

function addToCart(productId, qty = 1) {
  const quantity = Math.max(1, Number(qty) || 1);
  const cart = loadCart();
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += quantity;
  } else {
    cart.push({ id: productId, qty: quantity });
  }
  saveCart(cart);
  renderCart();
}

function updateCartItem(productId, delta) {
  const cart = loadCart();
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    const index = cart.findIndex((entry) => entry.id === productId);
    cart.splice(index, 1);
  }
  saveCart(cart);
  renderCart();
}

function renderCart() {
  const cart = loadCart();
  const products = loadProducts();
  const lang = getLang();
  const map = translations[lang] || translations.en;

  cartItems.innerHTML = "";

  if (cart.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = map["cart.empty"];
    cartItems.appendChild(empty);
    cartTotal.textContent = "$0";
    cartCount.textContent = "0";
    return;
  }

  let total = 0;
  let count = 0;

  cart.forEach((item, index) => {
    const product = products.find((entry) => entry.id === item.id);
    if (!product) return;
    total += product.price * item.qty;
    count += item.qty;

    const row = document.createElement("div");
    row.className = "cart-item";

    const thumb = document.createElement("div");
    thumb.className = "cart-thumb";
    if (product.image) {
      const img = document.createElement("img");
      img.src = product.image;
      img.alt = product.name;
      img.loading = "lazy";
      img.decoding = "async";
      img.fetchPriority = "low";
      thumb.appendChild(img);
    } else {
      thumb.style.background = fallbackGradients[index % fallbackGradients.length];
    }

    const info = document.createElement("div");
    const title = document.createElement("p");
    title.textContent = product.name;
    const price = document.createElement("p");
    price.className = "price";
    price.textContent = formatPrice(product.price);
    info.appendChild(title);
    info.appendChild(price);

    const controls = document.createElement("div");
    controls.className = "qty";

    const minus = document.createElement("button");
    minus.type = "button";
    minus.textContent = "-";
    minus.addEventListener("click", () => updateCartItem(product.id, -1));

    const qty = document.createElement("span");
    qty.textContent = item.qty;

    const plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.addEventListener("click", () => updateCartItem(product.id, 1));

    const addMore = document.createElement("button");
    addMore.type = "button";
    addMore.className = "cart-add";
    addMore.textContent = map["actions.add"];
    addMore.addEventListener("click", () => updateCartItem(product.id, 1));

    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = map["cart.remove"];
    remove.addEventListener("click", () => {
      updateCartItem(product.id, -item.qty);
    });

    controls.appendChild(minus);
    controls.appendChild(qty);
    controls.appendChild(plus);
    controls.appendChild(addMore);
    controls.appendChild(remove);

    row.appendChild(thumb);
    row.appendChild(info);
    row.appendChild(controls);

    cartItems.appendChild(row);
  });

  cartTotal.textContent = formatPrice(total);
  cartCount.textContent = count.toString();
}

function isAnyModalOpen() {
  return (
    cartDrawer?.classList.contains("open") ||
    adminPanel?.classList.contains("show") ||
    authPanel?.classList.contains("show") ||
    paymentPanel?.classList.contains("show") ||
    productPanel?.classList.contains("show")
  );
}

function maybeCloseOverlay() {
  if (isAnyModalOpen()) return;
  if (overlay) overlay.classList.remove("show");
  document.body.classList.remove("modal-open");
}

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("show");
  document.body.classList.add("modal-open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  maybeCloseOverlay();
}

function openAdmin() {
  adminPanel.classList.add("show");
  overlay.classList.add("show");
  document.body.classList.add("modal-open");
  setAdminTab("products");
  applyAdminPermissions();
  renderUserList();
  renderRoleLog();
  renderStockAlerts();
  renderInventoryReport();
  renderBackupList();
  renderBackupLogs();
}

function closeAdmin() {
  adminPanel.classList.remove("show");
  maybeCloseOverlay();
}

function openAuth() {
  authPanel.classList.add("show");
  overlay.classList.add("show");
  document.body.classList.add("modal-open");
  if (loginForm && registerForm) {
    loginForm.classList.remove("is-hidden");
    registerForm.classList.add("is-hidden");
  }
  updateAuthUI();
}

function closeAuth() {
  authPanel.classList.remove("show");
  maybeCloseOverlay();
}

function renderAdminList() {
  const products = loadProducts();
  const lang = getLang();
  const map = translations[lang] || translations.en;
  const canEdit = currentUser?.role === "admin" || currentUser?.role === "management";

  adminList.innerHTML = "";
  products.forEach((product) => {
    const item = document.createElement("div");
    item.className = "admin-item";

    const info = document.createElement("div");
    const stockValue = Number.isFinite(Number(product.stock)) ? Number(product.stock) : 0;
    const thresholdValue = Number.isFinite(Number(product.low_stock_threshold))
      ? Number(product.low_stock_threshold)
      : 5;
    const stockLabel = `${map["admin.stockLabel"]}: ${stockValue}`;
    const thresholdLabel = `${map["admin.thresholdLabel"]}: ${thresholdValue}`;
    const skuLabel = product.sku ? ` · ${map["admin.colSku"]}: ${product.sku}` : "";
    info.textContent = `${product.name} · ${formatPrice(product.price)}${skuLabel} · ${stockLabel} · ${thresholdLabel}`;

    const actions = document.createElement("div");
    actions.className = "admin-actions";

    const edit = document.createElement("button");
    edit.type = "button";
    edit.textContent = map["admin.edit"];
    edit.disabled = !canEdit;
    edit.addEventListener("click", () => {
      if (!canEdit) return;
      editingProductId = product.id;
      document.getElementById("productName").value = product.name;
      document.getElementById("productCategory").value = product.category;
      document.getElementById("productPrice").value = product.price;
      document.getElementById("productImage").value = product.image || "";
      document.getElementById("productNote").value = product.note || "";
      if (productSku) productSku.value = product.sku || "";
      if (productStock) productStock.value = product.stock ?? 0;
      if (productLowStock) productLowStock.value = product.low_stock_threshold ?? 5;
      if (productImageFile) productImageFile.value = "";
      if (adminSubmit) {
        adminSubmit.textContent = map["admin.update"];
      }
    });

    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = map["admin.delete"];
    remove.disabled = !canEdit;
    remove.addEventListener("click", async () => {
      if (!canEdit) return;
      await apiRequest(`/api/products/${product.id}`, { method: "DELETE" });
      await fetchProducts();
      renderFilters();
      renderProducts();
      renderHighlights();
      renderAdminList();
      renderStockAlerts();
      renderInventoryReport();
    });

    actions.appendChild(edit);
    actions.appendChild(remove);

    item.appendChild(info);
    item.appendChild(actions);
    adminList.appendChild(item);
  });
}

function renderStockAlerts() {
  if (!currentUser || currentUser.role !== "admin") return;

  const lang = getLang();
  const map = translations[lang] || translations.en;
  const products = loadProducts();
  const lowItems = products.filter((product) => {
    const stockValue = Number.isFinite(Number(product.stock)) ? Number(product.stock) : 0;
    const thresholdValue = Number.isFinite(Number(product.low_stock_threshold))
      ? Number(product.low_stock_threshold)
      : 5;
    return thresholdValue > 0 && stockValue <= thresholdValue;
  });

  if (notifCount) {
    notifCount.textContent = lowItems.length.toString();
    notifCount.classList.toggle("is-hidden", lowItems.length === 0);
  }

  if (notifList) {
    notifList.innerHTML = "";
    if (lowItems.length === 0) {
      const item = document.createElement("div");
      item.className = "notif-item";
      item.textContent = map["admin.noAlerts"];
      notifList.appendChild(item);
    } else {
      lowItems.forEach((product) => {
        const item = document.createElement("div");
        item.className = "notif-item";
        item.dataset.category = product.category;

        const title = document.createElement("strong");
        title.textContent = product.name;

        const meta = document.createElement("small");
        const stockValue = Number.isFinite(Number(product.stock)) ? Number(product.stock) : 0;
        meta.textContent = `${map["admin.lowStockTag"]} · ${map["admin.stockLabel"]}: ${stockValue}`;

        item.appendChild(title);
        item.appendChild(meta);
        item.addEventListener("click", () => {
          openAdmin();
          setAdminTab("inventory");
          if (inventoryCategory) inventoryCategory.value = product.category;
          if (inventoryStockFilter) inventoryStockFilter.value = "low";
          if (inventorySearch) inventorySearch.value = product.name;
          renderInventoryReport();
          if (notifPanel) notifPanel.classList.remove("show");
        });
        notifList.appendChild(item);
      });
    }
  }
}

function renderInventoryReport() {
  if (!inventoryReport && !inventoryReportAlt) return;
  if (inventoryReport) inventoryReport.innerHTML = "";
  if (inventoryReportAlt) inventoryReportAlt.innerHTML = "";
  if (
    !currentUser ||
    (currentUser.role !== "admin" &&
      currentUser.role !== "management" &&
      currentUser.role !== "staff")
  ) {
    return;
  }
  const canEdit = currentUser?.role === "admin" || currentUser?.role === "management";

  const lang = getLang();
  const map = translations[lang] || translations.en;
  const products = loadProducts();
  const searchTerm = (inventorySearch?.value || "").trim().toLowerCase();
  const categoryFilter = inventoryCategory?.value || "all";
  const stockFilter = inventoryStockFilter?.value || "all";

  const filtered = products.filter((product) => {
    const stockValue = Number.isFinite(Number(product.stock)) ? Number(product.stock) : 0;
    const thresholdValue = Number.isFinite(Number(product.low_stock_threshold))
      ? Number(product.low_stock_threshold)
      : 5;
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm) ||
      (product.note || "").toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      (product.sku || "").toLowerCase().includes(searchTerm);
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter;
    const matchesStock =
      stockFilter === "all" ||
      (stockFilter === "low" && thresholdValue > 0 && stockValue <= thresholdValue) ||
      (stockFilter === "out" && stockValue === 0);
    return matchesSearch && matchesCategory && matchesStock;
  });

  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "admin-item";
    empty.textContent = map["admin.inventoryEmpty"];
    if (inventoryReport) inventoryReport.appendChild(empty.cloneNode(true));
    if (inventoryReportAlt) inventoryReportAlt.appendChild(empty);
    return;
  }

  filtered.forEach((product) => {
    const item = document.createElement("div");
    item.className = "admin-item inventory-row";

    const stockValue = Number.isFinite(Number(product.stock)) ? Number(product.stock) : 0;
    const thresholdValue = Number.isFinite(Number(product.low_stock_threshold))
      ? Number(product.low_stock_threshold)
      : 5;
    const wholesaleValue = Number.isFinite(Number(product.wholesale_price))
      ? Number(product.wholesale_price)
      : 0;
    const retailValue = Number.isFinite(Number(product.retail_price))
      ? Number(product.retail_price)
      : Number(product.price) || 0;
    const profitValue = retailValue - wholesaleValue;

    const title = document.createElement("div");
    const skuTag = product.sku ? ` · ${map["admin.colSku"]}: ${product.sku}` : "";
    title.textContent = `${product.name}${skuTag} · ${formatPrice(retailValue)} · ${map["admin.stockLabel"]}: ${stockValue} · ${map["admin.thresholdLabel"]}: ${thresholdValue}`;

    const wholesaleInput = document.createElement("input");
    wholesaleInput.type = "number";
    wholesaleInput.min = "0";
    wholesaleInput.step = "0.01";
    wholesaleInput.value = wholesaleValue.toString();
    wholesaleInput.setAttribute("aria-label", map["admin.wholesale"]);
    wholesaleInput.setAttribute("placeholder", map["admin.wholesale"]);

    const retailInput = document.createElement("input");
    retailInput.type = "number";
    retailInput.min = "0";
    retailInput.step = "0.01";
    retailInput.value = retailValue.toString();
    retailInput.setAttribute("aria-label", map["admin.retail"]);
    retailInput.setAttribute("placeholder", map["admin.retail"]);

    const profit = document.createElement("div");
    profit.className = "profit";
    profit.textContent = `${map["admin.profit"]}: ${formatPrice(Math.max(0, profitValue))}`;

    function updateProfit() {
      const wholesaleNum = parsePriceInput(wholesaleInput.value);
      const retailNum = parsePriceInput(retailInput.value);
      const nextProfit = Math.max(0, retailNum - wholesaleNum);
      profit.textContent = `${map["admin.profit"]}: ${formatPrice(nextProfit)}`;
    }

    wholesaleInput.addEventListener("input", updateProfit);
    retailInput.addEventListener("input", updateProfit);

    const saveButton = document.createElement("button");
    saveButton.type = "button";
    saveButton.className = "ghost";
    saveButton.textContent = map["admin.save"];
    saveButton.disabled = !canEdit;
    saveButton.addEventListener("click", async () => {
      if (!canEdit) return;
      const wholesaleNum = parsePriceInput(wholesaleInput.value);
      const retailNum = parsePriceInput(retailInput.value);
      await apiRequest(`/api/products/${product.id}`, {
        method: "PUT",
        body: JSON.stringify({
          name: product.name,
          category: product.category,
          price: Number.isFinite(retailNum) ? retailNum : product.price,
          image: product.image || "",
          note: product.note || "",
          tag: product.tag || "New",
          stock: stockValue,
          lowStockThreshold: thresholdValue,
          wholesalePrice: Number.isFinite(wholesaleNum) ? wholesaleNum : 0,
          retailPrice: Number.isFinite(retailNum) ? retailNum : product.price,
        }),
      });
      await fetchProducts();
      renderInventoryReport();
      renderAdminList();
      renderStockAlerts();
    });

    wholesaleInput.disabled = !canEdit;
    retailInput.disabled = !canEdit;

    item.appendChild(title);
    item.appendChild(wholesaleInput);
    item.appendChild(retailInput);
    item.appendChild(profit);
    item.appendChild(saveButton);

    if (inventoryReport) inventoryReport.appendChild(item.cloneNode(true));
    if (inventoryReportAlt) inventoryReportAlt.appendChild(item);
  });
}

function getFilteredInventoryProducts() {
  const products = loadProducts();
  const searchTerm = (inventorySearch?.value || "").trim().toLowerCase();
  const categoryFilter = inventoryCategory?.value || "all";
  const stockFilter = inventoryStockFilter?.value || "all";

  return products.filter((product) => {
    const stockValue = Number.isFinite(Number(product.stock)) ? Number(product.stock) : 0;
    const thresholdValue = Number.isFinite(Number(product.low_stock_threshold))
      ? Number(product.low_stock_threshold)
      : 5;
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm) ||
      (product.note || "").toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm);
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter;
    const matchesStock =
      stockFilter === "all" ||
      (stockFilter === "low" && thresholdValue > 0 && stockValue <= thresholdValue) ||
      (stockFilter === "out" && stockValue === 0);
    return matchesSearch && matchesCategory && matchesStock;
  });
}

function openReportWindow(title, columns, rows) {
  const win = window.open("", "_blank", "width=980,height=720");
  if (!win) return;
  const head = `
    <style>
      body { font-family: Arial, sans-serif; margin: 24px; color: #222; }
      h1 { font-size: 20px; margin: 0 0 12px; }
      table { width: 100%; border-collapse: collapse; font-size: 13px; }
      th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
      th { background: #f4f4f4; }
      .meta { margin-bottom: 12px; color: #666; font-size: 12px; }
      @media print { body { margin: 0; } }
    </style>
  `;
  const tableHead = columns.map((col) => `<th>${col}</th>`).join("");
  const tableRows = rows
    .map(
      (row) =>
        `<tr>${row
          .map((cell) =>
            cell && cell.__html ? `<td>${cell.__html}</td>` : `<td>${cell}</td>`
          )
          .join("")}</tr>`
    )
    .join("");
  win.document.write(
    `<html><head><title>${title}</title>${head}</head><body>` +
      `<h1>${title}</h1>` +
      `<div class="meta">${new Date().toLocaleString()}</div>` +
      `<table><thead><tr>${tableHead}</tr></thead><tbody>${tableRows}</tbody></table>` +
      `</body></html>`
  );
  win.document.close();
  win.focus();
  win.print();
}

function openInventoryPrint() {
  if (!currentUser || currentUser.role !== "admin") return;
  const lang = getLang();
  const map = translations[lang] || translations.en;
  const products = loadProducts();
  const searchTerm = (inventorySearch?.value || "").trim().toLowerCase();
  const categoryFilter = inventoryCategory?.value || "all";
  const stockFilter = inventoryStockFilter?.value || "all";
  const filtered = products.filter((product) => {
    const stockValue = Number.isFinite(Number(product.stock)) ? Number(product.stock) : 0;
    const thresholdValue = Number.isFinite(Number(product.low_stock_threshold))
      ? Number(product.low_stock_threshold)
      : 5;
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm) ||
      (product.note || "").toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm);
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter;
    const matchesStock =
      stockFilter === "all" ||
      (stockFilter === "low" && thresholdValue > 0 && stockValue <= thresholdValue) ||
      (stockFilter === "out" && stockValue === 0);
    return matchesSearch && matchesCategory && matchesStock;
  });
  const rows = filtered
    .map((product) => {
      const stockValue = Number.isFinite(Number(product.stock)) ? Number(product.stock) : 0;
      const thresholdValue = Number.isFinite(Number(product.low_stock_threshold))
        ? Number(product.low_stock_threshold)
        : 5;
      const wholesaleValue = Number.isFinite(Number(product.wholesale_price))
        ? Number(product.wholesale_price)
        : 0;
      const retailValue = Number.isFinite(Number(product.retail_price))
        ? Number(product.retail_price)
        : Number(product.price) || 0;
      const profitValue = Math.max(0, retailValue - wholesaleValue);
      return `<tr><td>${product.name}</td><td>${product.category}</td><td>${formatPrice(
        product.price
      )}</td><td>${stockValue}</td><td>${thresholdValue}</td><td>${formatPrice(
        wholesaleValue
      )}</td><td>${formatPrice(retailValue)}</td><td>${formatPrice(profitValue)}</td></tr>`;
    })
    .join("");

  const html = `<!DOCTYPE html>
  <html lang="${lang}">
    <head>
      <meta charset="UTF-8" />
      <title>${map["admin.inventoryHeader"]}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 24px; color: #2c1e14; }
        h1 { margin: 0 0 16px; font-size: 22px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #e1d7cd; padding: 8px; text-align: left; }
        th { background: #f6efe7; }
      </style>
    </head>
    <body>
      <h1>${map["admin.inventoryHeader"]}</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>${map["admin.stockLabel"]}</th>
            <th>${map["admin.thresholdLabel"]}</th>
            <th>${map["admin.wholesale"]}</th>
            <th>${map["admin.retail"]}</th>
            <th>${map["admin.profit"]}</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <script>window.onload = () => window.print();</script>
    </body>
  </html>`;

  const win = window.open("", "_blank");
  if (!win) return;
  win.document.open();
  win.document.write(html);
  win.document.close();
}

async function renderUserList() {
  if (!userList) return;
  userList.innerHTML = "";
  if (!currentUser || currentUser.role !== "admin") return;

  const lang = getLang();
  const map = translations[lang] || translations.en;
  const res = await apiRequest("/api/users");
  if (!res.ok) return;

  const filterRole = userRoleFilter?.value || "all";
  const users = res.data.filter((user) => filterRole === "all" || user.role === filterRole);

  users.forEach((user) => {
    const item = document.createElement("div");
    item.className = "admin-item";

    const info = document.createElement("div");
    const status = user.banned ? ` · ${map["admin.banned"]}` : "";
    info.textContent = `${user.name} · ${user.email}${status}`;

    const actions = document.createElement("div");
    actions.className = "admin-actions";

    const badge = document.createElement("span");
    badge.className = `role-badge role-${user.role}`;
    badge.textContent = user.role;

    const roleSelect = document.createElement("select");
    ["customer", "staff", "management", "admin"].forEach((role) => {
      const option = document.createElement("option");
      option.value = role;
      option.textContent = role;
      if (user.role === role) option.selected = true;
      roleSelect.appendChild(option);
    });
    roleSelect.disabled = user.role === "admin";
    const previousRole = user.role;
    roleSelect.addEventListener("change", async () => {
      const nextRole = roleSelect.value;
      const res = await apiRequest(`/api/users/${user.id}/role`, {
        method: "POST",
        body: JSON.stringify({ role: nextRole }),
      });
      if (!res.ok) {
        roleSelect.value = previousRole;
        return;
      }
      renderUserList();
      renderRoleLog();
    });

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.textContent = user.banned ? map["admin.unban"] : map["admin.ban"];
    toggle.addEventListener("click", async () => {
      await apiRequest(`/api/users/${user.id}/ban`, {
        method: "POST",
        body: JSON.stringify({ banned: !user.banned }),
      });
      renderUserList();
      renderRoleLog();
    });

    actions.appendChild(badge);
    actions.appendChild(roleSelect);
    actions.appendChild(toggle);
    item.appendChild(info);
    item.appendChild(actions);
    userList.appendChild(item);
  });
}

async function renderRoleLog() {
  if (!roleLog) return;
  roleLog.innerHTML = "";
  if (!currentUser || currentUser.role !== "admin") return;

  const res = await apiRequest("/api/role-changes");
  if (!res.ok) return;

  if (!res.data.length) {
    const empty = document.createElement("div");
    empty.className = "admin-item";
    const lang = getLang();
    const map = translations[lang] || translations.en;
    empty.textContent = map["admin.roleLogEmpty"];
    roleLog.appendChild(empty);
    return;
  }

  res.data.forEach((entry) => {
    const item = document.createElement("div");
    item.className = "admin-item";
    const when = new Date(entry.created_at).toLocaleString();
    item.textContent = `${entry.actor_email} → ${entry.target_email} (${entry.from_role} → ${entry.to_role}) · ${when}`;
    roleLog.appendChild(item);
  });
}

async function renderBackupList() {
  if (!backupList) return;
  backupList.innerHTML = "";
  if (!currentUser || (currentUser.role !== "admin" && currentUser.role !== "management")) return;

  const lang = getLang();
  const map = translations[lang] || translations.en;
  const res = await apiRequest("/api/backup/db/list");
  if (!res.ok) return;

  if (!res.data.length) {
    const empty = document.createElement("div");
    empty.className = "admin-item";
    empty.textContent = map["admin.backupEmpty"];
    backupList.appendChild(empty);
    return;
  }

  res.data.forEach((entry) => {
    const item = document.createElement("div");
    item.className = "admin-item";

    const info = document.createElement("div");
    const when = new Date(entry.createdAt).toLocaleString();
    info.textContent = `${entry.filename} · ${map["admin.backupSize"]}: ${formatBytes(
      entry.size
    )} · ${map["admin.backupCreated"]}: ${when}`;

    const actions = document.createElement("div");
    actions.className = "admin-actions";

    const restoreBtn = document.createElement("button");
    restoreBtn.type = "button";
    restoreBtn.textContent = map["admin.backupRestore"];
    restoreBtn.addEventListener("click", async () => {
      const confirmRestore = window.confirm(map["admin.restoreDbConfirm"]);
      if (!confirmRestore) return;
      const resRestore = await apiRequest("/api/backup/db/restore", {
        method: "POST",
        body: JSON.stringify({ filename: entry.filename }),
      });
      if (!resRestore.ok) {
        const reason = resRestore.data?.error ? ` (${resRestore.data.error})` : "";
        alert(`${map["admin.restoreFailed"]}${reason}`);
        return;
      }
      await renderBackupList();
      await renderBackupLogs();
      alert(map["admin.restoreDbDone"]);
    });

    const downloadBtn = document.createElement("button");
    downloadBtn.type = "button";
    downloadBtn.textContent = map["admin.backupDb"];
    downloadBtn.addEventListener("click", async () => {
      const token = getAuthToken();
      const resFile = await fetch(
        `/api/backup/db/file?filename=${encodeURIComponent(entry.filename)}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (!resFile.ok) {
        const reason = resFile.status ? ` (${resFile.status})` : "";
        alert(`${map["admin.restoreFailed"]}${reason}`);
        return;
      }
      const blob = await resFile.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = entry.filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    });

    actions.appendChild(restoreBtn);
    actions.appendChild(downloadBtn);
    item.appendChild(info);
    item.appendChild(actions);
    backupList.appendChild(item);
  });
}

async function renderBackupLogs() {
  if (!backupLogs) return;
  backupLogs.innerHTML = "";
  if (!currentUser || (currentUser.role !== "admin" && currentUser.role !== "management")) return;

  const lang = getLang();
  const map = translations[lang] || translations.en;
  const res = await apiRequest("/api/backup/logs");
  if (!res.ok) return;

  if (!res.data.length) {
    const empty = document.createElement("div");
    empty.className = "admin-item";
    empty.textContent = map["admin.backupLogEmpty"];
    backupLogs.appendChild(empty);
    return;
  }

  res.data.forEach((entry) => {
    const item = document.createElement("div");
    item.className = "admin-item";
    const when = new Date(entry.created_at).toLocaleString();
    const sizeText = entry.size_bytes ? ` · ${formatBytes(entry.size_bytes)}` : "";
    const modeText = entry.mode ? ` · ${entry.mode}` : "";
    const fileText = entry.filename ? ` · ${entry.filename}` : "";
    const targetLabel =
      entry.target === "database-custom" ? "database (custom path)" : entry.target;
    item.textContent = `${entry.actor_email} · ${entry.action} ${targetLabel}${modeText}${fileText}${sizeText} · ${when}`;
    backupLogs.appendChild(item);
  });
}
function renderPaymentList() {
  const payments = loadPayments();
  const lang = getLang();
  const map = translations[lang] || translations.en;

  if (!paymentList) return;
  paymentList.innerHTML = "";

  payments.slice().reverse().forEach((payment) => {
    const item = document.createElement("div");
    item.className = "payment-list-item";

    const title = document.createElement("strong");
    title.textContent = `${payment.name} · ${payment.amount}`;

    const meta = document.createElement("div");
    meta.textContent = `${map["payment.sender"]}: ${payment.sender}`;

    const note = document.createElement("div");
    note.textContent = `${map["payment.phone"]}: ${payment.phone}`;

    const time = document.createElement("div");
    time.textContent = new Date(payment.createdAt).toLocaleString();

    item.appendChild(title);
    item.appendChild(meta);
    item.appendChild(note);
    item.appendChild(time);

    if (payment.receipt) {
      const thumb = document.createElement("div");
      thumb.className = "payment-thumb";
      const img = document.createElement("img");
      img.src = payment.receipt;
      img.alt = "receipt";
      thumb.appendChild(img);
      item.appendChild(thumb);
    }

    paymentList.appendChild(item);
  });
}

if (searchInput) {
  searchInput.addEventListener("input", renderProducts);
}

if (productGrid) {
  productGrid.addEventListener("click", (event) => {
    if (event.target.closest("button.add")) return;
    const card = event.target.closest(".product");
    const productId = card?.dataset?.productId;
    if (productId) openProductDetail(productId);
  });
}

if (highlightGrid) {
  highlightGrid.addEventListener("click", (event) => {
    if (event.target.closest("button.add")) return;
    const card = event.target.closest(".product");
    const productId = card?.dataset?.productId;
    if (productId) openProductDetail(productId);
  });
}

if (categoryFilter) {
  categoryFilter.addEventListener("change", renderProducts);
}

if (priceFilter) {
  priceFilter.addEventListener("change", renderProducts);
}

if (resetFilters) {
  resetFilters.addEventListener("click", () => {
    searchInput.value = "";
    categoryFilter.value = "all";
    priceFilter.value = "all";
    renderProducts();
  });
}

categoryCards.forEach((card) => {
  card.addEventListener("click", () => {
    const category = card.dataset.category;
    if (!category) return;
    categoryFilter.value = category;
    renderProducts();
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  });
});

categoryCircles.forEach((circle) => {
  circle.addEventListener("click", () => {
    const category = circle.dataset.category;
    if (!category || !categoryFilter) return;
    const next = categoryFilter.value === category ? "all" : category;
    categoryFilter.value = next;
    renderProducts();
    categoryCircles.forEach((item) => item.classList.remove("is-active"));
    if (next !== "all") {
      circle.classList.add("is-active");
    }
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  });
});

if (cartButton) {
  cartButton.addEventListener("click", openCart);
}

if (cartClose) {
  cartClose.addEventListener("click", closeCart);
}

if (overlay) {
  overlay.addEventListener("click", () => {
    closeCart();
    closeAdmin();
    closePaymentPanel();
    closeAuth();
    closeProductPanel();
  });
}

if (productClose) {
  productClose.addEventListener("click", closeProductPanel);
}

if (productQtyInc) {
  productQtyInc.addEventListener("click", () => {
    if (!productPanel?.classList.contains("show")) return;
    productDetailState.qty = Math.min(10, productDetailState.qty + 1);
    if (productQtyValue) productQtyValue.textContent = productDetailState.qty;
  });
}

if (productQtyDec) {
  productQtyDec.addEventListener("click", () => {
    if (!productPanel?.classList.contains("show")) return;
    productDetailState.qty = Math.max(1, productDetailState.qty - 1);
    if (productQtyValue) productQtyValue.textContent = productDetailState.qty;
  });
}

if (productAdd) {
  productAdd.addEventListener("click", () => {
    if (!productDetailState.id) return;
    addToCart(productDetailState.id, productDetailState.qty);
    closeProductPanel();
  });
}

if (adminToggle) {
  adminToggle.addEventListener("click", () => {
    const user = currentUser;
    if (user?.role === "admin" || user?.role === "management" || user?.role === "staff") {
      openAdmin();
    }
  });
}

if (adminClose) {
  adminClose.addEventListener("click", closeAdmin);
}

if (printProductsReport) {
  printProductsReport.addEventListener("click", () => {
    if (!currentUser || (currentUser.role !== "admin" && currentUser.role !== "management")) {
      return;
    }
    const lang = getLang();
    const map = translations[lang] || translations.en;
    const products = loadProducts();
    const columns = [
      map["admin.colSku"],
      map["admin.colName"],
      map["admin.colCategory"],
      map["admin.colPrice"],
      map["admin.colStock"],
    ];
    const rows = products.map((product) => {
      const stockValue = Number.isFinite(Number(product.stock)) ? Number(product.stock) : 0;
      const retailValue = Number.isFinite(Number(product.retail_price))
        ? Number(product.retail_price)
        : Number(product.price) || 0;
      return [
        product.sku || "",
        product.name,
        product.category,
        formatPrice(retailValue),
        stockValue,
      ];
    });
    openReportWindow(map["admin.reportProducts"], columns, rows);
  });
}

if (printInventoryReport) {
  printInventoryReport.addEventListener("click", () => {
    if (
      !currentUser ||
      (currentUser.role !== "admin" && currentUser.role !== "management" && currentUser.role !== "staff")
    ) {
      return;
    }
    const lang = getLang();
    const map = translations[lang] || translations.en;
    const filtered = getFilteredInventoryProducts();
    const columns = [
      map["admin.colSku"],
      map["admin.colName"],
      map["admin.colCategory"],
      map["admin.colPrice"],
      map["admin.colStock"],
      map["admin.colThreshold"],
      map["admin.colWholesale"],
      map["admin.colRetail"],
      map["admin.colProfit"],
    ];
    const rows = filtered.map((product) => {
      const stockValue = Number.isFinite(Number(product.stock)) ? Number(product.stock) : 0;
      const thresholdValue = Number.isFinite(Number(product.low_stock_threshold))
        ? Number(product.low_stock_threshold)
        : 5;
      const wholesaleValue = Number.isFinite(Number(product.wholesale_price))
        ? Number(product.wholesale_price)
        : 0;
      const retailValue = Number.isFinite(Number(product.retail_price))
        ? Number(product.retail_price)
        : Number(product.price) || 0;
      const profitValue = Math.max(0, retailValue - wholesaleValue);
      return [
        product.sku || "",
        product.name,
        product.category,
        formatPrice(retailValue),
        stockValue,
        thresholdValue,
        formatPrice(wholesaleValue),
        formatPrice(retailValue),
        formatPrice(profitValue),
      ];
    });
    openReportWindow(map["admin.inventoryHeader"], columns, rows);
  });
}

if (authToggle) {
  authToggle.addEventListener("click", openAuth);
}

if (authClose) {
  authClose.addEventListener("click", closeAuth);
}

if (showRegisterButton) {
  showRegisterButton.addEventListener("click", () => {
    if (loginForm) loginForm.classList.add("is-hidden");
    if (registerForm) registerForm.classList.remove("is-hidden");
    if (authStatus) authStatus.textContent = "";
  });
}

if (showLoginButton) {
  showLoginButton.addEventListener("click", () => {
    if (registerForm) registerForm.classList.add("is-hidden");
    if (loginForm) loginForm.classList.remove("is-hidden");
    if (authStatus) authStatus.textContent = "";
  });
}

if (paymentClose) {
  paymentClose.addEventListener("click", closePaymentPanel);
}

if (adminForm) {
  adminForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const user = currentUser;
    if (!user || (user.role !== "admin" && user.role !== "management")) {
      return;
    }
    const name = document.getElementById("productName").value.trim();
    const categoryInput = document.getElementById("productCategory").value.trim();
    const category = normalizeCategory(categoryInput);
    const price = parsePriceInput(document.getElementById("productPrice").value);
    const sku = (productSku?.value || "").trim();
    const image = document.getElementById("productImage").value.trim();
    const note = document.getElementById("productNote").value.trim();
    const stock = productStock ? Number(productStock.value) : 0;
    const lowStockThreshold = productLowStock ? Number(productLowStock.value) : 5;
    const file = productImageFile?.files?.[0];

    if (!name || !category || Number.isNaN(price)) return;

    let finalImage = image;
    if (file) {
      finalImage = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => resolve("");
        reader.readAsDataURL(file);
      });
    }

    if (editingProductId) {
      await apiRequest(`/api/products/${editingProductId}`, {
        method: "PUT",
        body: JSON.stringify({
          name,
          sku,
          category,
          price,
          image: finalImage,
          note,
          tag: "New",
          stock,
          lowStockThreshold,
        }),
      });
    } else {
      await apiRequest("/api/products", {
        method: "POST",
        body: JSON.stringify({
          name,
          sku,
          category,
          price,
          image: finalImage,
          note,
          tag: "New",
          stock,
          lowStockThreshold,
        }),
      });
    }
    await fetchProducts();
    adminForm.reset();
    if (productImageFile) productImageFile.value = "";
    if (productStock) productStock.value = "";
    if (productLowStock) productLowStock.value = "";
    editingProductId = null;
    if (adminSubmit) {
      const lang = getLang();
      const map = translations[lang] || translations.en;
      adminSubmit.textContent = map["admin.add"];
    }
    renderFilters();
    renderProducts();
    renderHighlights();
    renderAdminList();
    renderStockAlerts();
    renderInventoryReport();
  });
}

if (productSku) {
  productSku.addEventListener("input", async () => {
    const sku = productSku.value.trim().toLowerCase();
    if (!sku) return;
    if (!loadProducts().length) {
      await fetchProducts();
    }
    const match = loadProducts().find((product) => (product.sku || "").toLowerCase() === sku);
    if (!match) return;

    if (document.getElementById("productName")) {
      document.getElementById("productName").value = match.name || "";
    }
    if (document.getElementById("productCategory")) {
      const select = document.getElementById("productCategory");
      const normalized = normalizeCategory(match.category);
      const raw = (match.category || "").toString().trim();
      const target = normalized || raw;
      const options = Array.from(select.options);
      const found =
        options.find((opt) => opt.value.toLowerCase() === target.toLowerCase()) ||
        options.find((opt) => opt.textContent.trim().toLowerCase() === target.toLowerCase());
      if (found) {
        select.value = found.value;
      } else {
        select.value = "Men";
      }
    }
    if (document.getElementById("productPrice")) {
      const priceValue = match.retail_price ?? match.retailPrice ?? match.price ?? "";
      document.getElementById("productPrice").value = priceValue.toString();
    }
    if (document.getElementById("productImage")) {
      document.getElementById("productImage").value = match.image || "";
    }
    if (document.getElementById("productNote")) {
      document.getElementById("productNote").value = match.note || "";
    }
    if (productStock) productStock.value = match.stock ?? 0;
    if (productLowStock) productLowStock.value = match.low_stock_threshold ?? 5;

    editingProductId = match.id;
    if (adminSubmit) {
      const lang = getLang();
      const map = translations[lang] || translations.en;
      adminSubmit.textContent = map["admin.update"];
    }
  });
}

if (confirmOrderButton) {
  confirmOrderButton.addEventListener("click", () => {
    const lang = getLang();
    const map = translations[lang] || translations.en;
    const { text, total } = buildOrderMessage(lang);
    if (!text) {
      alert(map["alert.empty"]);
      return;
    }
    openPaymentPanel(total);
    alert(map["alert.checkout"]);
  });
}

const phoneNumber = "01023139039";
if (paymentNumber) paymentNumber.textContent = phoneNumber;

if (copyNumber) {
  copyNumber.addEventListener("click", () => {
    navigator.clipboard.writeText(phoneNumber);
  });
}

if (copyAmount) {
  copyAmount.addEventListener("click", () => {
    if (paymentAmount) navigator.clipboard.writeText(paymentAmount.textContent);
  });
}

function openPaymentPanel(total) {
  if (paymentAmount) paymentAmount.textContent = formatPrice(total);
  if (paymentPanel) paymentPanel.classList.add("show");
  if (overlay) overlay.classList.add("show");
  document.body.classList.add("modal-open");
}

function closePaymentPanel() {
  if (paymentPanel) paymentPanel.classList.remove("show");
  maybeCloseOverlay();
}

if (paymentForm) {
  paymentForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const name = document.getElementById("payerName").value.trim();
    const phone = document.getElementById("payerPhone").value.trim();
    const sender = document.getElementById("senderWallet").value.trim();
    const receipt = receiptFile?.files?.[0];

    if (!name || !phone || !sender) return;

    let receiptData = "";
    if (receipt) {
      receiptData = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => resolve("");
        reader.readAsDataURL(receipt);
      });
    }

    const payment = {
      name,
      phone,
      sender,
      amount: paymentAmount ? paymentAmount.textContent : "",
      method: getPaymentLabel(getSelectedPayment(), getLang()),
      receipt: receiptData,
      createdAt: Date.now(),
    };

    const payments = loadPayments();
    payments.push(payment);
    savePayments(payments);

    const cart = loadCart();
    if (cart.length) {
      await apiRequest("/api/stock/consume", {
        method: "POST",
        body: JSON.stringify({ items: cart }),
      });
      saveCart([]);
      renderCart();
      await fetchProducts();
      renderProducts();
      renderHighlights();
      renderAdminList();
      renderStockAlerts();
      renderInventoryReport();
    }

    paymentForm.reset();
    if (receiptFile) receiptFile.value = "";
    renderPaymentList();
    closePaymentPanel();

    const lang = getLang();
    const map = translations[lang] || translations.en;
    alert(map["payment.saved"]);
  });
}

const form = document.querySelector(".contact-form");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.reset();
    const lang = getLang();
    const message =
      translations[lang]?.["alert.thanks"] || translations.en["alert.thanks"];
    alert(message);
  });
}

if (langToggle) {
  langToggle.addEventListener("click", () => {
    const nextLang = getLang() === "ar" ? "en" : "ar";
    setLang(nextLang);
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const lang = getLang();
    const map = translations[lang] || translations.en;
    const res = await apiRequest("/api/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      if (authStatus) {
        if (res.data?.error === "banned") {
          authStatus.textContent = map["auth.banned"];
        } else if (res.data?.error === "network") {
          authStatus.textContent = map["auth.serverError"];
        } else {
          authStatus.textContent = map["auth.invalid"];
        }
      }
      return;
    }
    setAuthToken(res.data.token);
    currentUser = res.data.user;
    await migrateProductsIfNeeded();
    await fetchProducts();
    renderFilters();
    renderProducts();
    renderHighlights();
    renderAdminList();
    renderStockAlerts();
    renderInventoryReport();
    updateAuthUI();
    renderUserList();
    closeAuth();
  });
}

if (registerForm) {
  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value;
    if (!name || !email || !password) return;

    const lang = getLang();
    const map = translations[lang] || translations.en;
    const res = await apiRequest("/api/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });
    if (!res.ok) {
      if (authStatus) {
        authStatus.textContent =
          res.data?.error === "exists" ? map["auth.exists"] : map["auth.serverError"];
      }
      return;
    }
    if (authStatus) authStatus.textContent = map["auth.created"];
    if (registerForm) registerForm.classList.add("is-hidden");
    if (loginForm) loginForm.classList.remove("is-hidden");
  });
}

if (logoutButton) {
  logoutButton.addEventListener("click", () => {
    setAuthToken("");
    currentUser = null;
    updateAuthUI();
    renderUserList();
    closeAuth();
  });
}

if (exportInventory) {
  exportInventory.addEventListener("click", openInventoryPrint);
}

if (exportInventoryAlt) {
  exportInventoryAlt.addEventListener("click", openInventoryPrint);
}

function setAdminTab(tab) {
  if (
    !tabProducts ||
    !tabInventory ||
    !tabUsers ||
    !tabBackup ||
    !productsTab ||
    !inventoryTab ||
    !usersTab ||
    !backupTab
  ) {
    return;
  }
  const isProducts = tab === "products";
  const isInventory = tab === "inventory";
  const isUsers = tab === "users";
  const isBackup = tab === "backup";
  tabProducts.classList.toggle("is-active", isProducts);
  tabInventory.classList.toggle("is-active", isInventory);
  tabUsers.classList.toggle("is-active", isUsers);
  tabBackup.classList.toggle("is-active", isBackup);
  productsTab.classList.toggle("is-active", isProducts);
  inventoryTab.classList.toggle("is-active", isInventory);
  usersTab.classList.toggle("is-active", isUsers);
  backupTab.classList.toggle("is-active", isBackup);
  if (isBackup) {
    renderBackupList();
    renderBackupLogs();
  }
}

if (tabProducts) {
  tabProducts.addEventListener("click", () => setAdminTab("products"));
}

if (tabInventory) {
  tabInventory.addEventListener("click", () => setAdminTab("inventory"));
}

if (tabUsers) {
  tabUsers.addEventListener("click", () => setAdminTab("users"));
}

if (tabBackup) {
  tabBackup.addEventListener("click", () => setAdminTab("backup"));
}

if (userRoleFilter) {
  userRoleFilter.addEventListener("change", renderUserList);
}

if (inventorySearch) {
  inventorySearch.addEventListener("input", renderInventoryReport);
}

if (inventoryCategory) {
  inventoryCategory.addEventListener("change", renderInventoryReport);
}

if (inventoryStockFilter) {
  inventoryStockFilter.addEventListener("change", renderInventoryReport);
}

if (createDbBackup) {
  createDbBackup.addEventListener("click", async () => {
    const res = await apiRequest("/api/backup/db/create", { method: "POST" });
    const lang = getLang();
    const map = translations[lang] || translations.en;
    if (!res.ok) {
      const reason = res.data?.error ? ` (${res.data.error})` : "";
      alert(`${map["admin.restoreFailed"]}${reason}`);
      return;
    }
    await renderBackupList();
    await renderBackupLogs();
    alert(map["admin.backupDone"]);
  });
}


if (restoreLatestDb) {
  restoreLatestDb.addEventListener("click", async () => {
    const lang = getLang();
    const map = translations[lang] || translations.en;
    const confirmRestore = window.confirm(map["admin.restoreDbConfirm"]);
    if (!confirmRestore) return;
    const list = await apiRequest("/api/backup/db/list");
    if (!list.ok || !list.data.length) {
      alert(map["admin.backupEmpty"]);
      return;
    }
    const latest = list.data[0];
    const res = await apiRequest("/api/backup/db/restore", {
      method: "POST",
      body: JSON.stringify({ filename: latest.filename }),
    });
    if (!res.ok) {
      const reason = res.data?.error ? ` (${res.data.error})` : "";
      alert(`${map["admin.restoreFailed"]}${reason}`);
      return;
    }
    await renderBackupList();
    await renderBackupLogs();
    alert(map["admin.restoreDbDone"]);
  });
}

if (backupProducts) {
  backupProducts.addEventListener("click", async () => {
    const res = await apiRequest("/api/backup/products");
    if (!res.ok) return;
    const blob = new Blob([JSON.stringify(res.data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `products-backup-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    const lang = getLang();
    const map = translations[lang] || translations.en;
    alert(map["admin.backupDone"]);
  });
}

if (restoreProducts && restoreFile) {
  restoreProducts.addEventListener("click", () => {
    restoreFile.click();
  });

  restoreFile.addEventListener("change", async () => {
    const file = restoreFile.files?.[0];
    if (!file) return;
    const text = await file.text();
    let payload = null;
    try {
      payload = JSON.parse(text);
    } catch (error) {
      payload = null;
    }
    const products = Array.isArray(payload?.products) ? payload.products : payload;
    const mode = window.confirm(map["admin.restoreConfirmReplace"])
      ? "replace"
      : "merge";
    if (mode === "merge") {
      const confirmMerge = window.confirm(map["admin.restoreConfirmMerge"]);
      if (!confirmMerge) return;
    }
    const res = await apiRequest("/api/restore/products", {
      method: "POST",
      body: JSON.stringify({ products, mode }),
    });
    const lang = getLang();
    const map = translations[lang] || translations.en;
    if (!res.ok) {
      const reason = res.data?.error ? ` (${res.data.error})` : "";
      alert(`${map["admin.restoreFailed"]}${reason}`);
      return;
    }
    await fetchProducts();
    renderInventoryReport();
    renderAdminList();
    renderStockAlerts();
    alert(map["admin.restoreDone"]);
    restoreFile.value = "";
  });
}



if (notifButton) {
  notifButton.addEventListener("click", (event) => {
    event.stopPropagation();
    if (notifPanel) {
      notifPanel.classList.toggle("show");
    }
  });
}

document.addEventListener("click", (event) => {
  if (!notifPanel || !notifPanel.classList.contains("show")) return;
  if (notifWrap && notifWrap.contains(event.target)) return;
  notifPanel.classList.remove("show");
});

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = getTheme() === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  });
}

if (window.matchMedia) {
  const themeQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const applySystemTheme = (event) => {
    if (localStorage.getItem(storageKeys.theme)) return;
    applyTheme(event.matches ? "dark" : "light");
  };
  if (themeQuery.addEventListener) {
    themeQuery.addEventListener("change", applySystemTheme);
  } else if (themeQuery.addListener) {
    themeQuery.addListener(applySystemTheme);
  }
}

function updateBackgroundParallax() {
  if (!bgImage) return;
  bgImage.style.transform = "translateY(0)";
}

window.addEventListener("scroll", updateBackgroundParallax, { passive: true });
updateBackgroundParallax();

setLang(getLang());
applyTheme(getTheme());
renderCart();
renderPaymentList();
fetchMe().then(async () => {
  await migrateProductsIfNeeded();
  await fetchProducts();
  renderFilters();
  renderProducts();
  renderHighlights();
  renderShowcase();
  updateShowcaseFeatureTheme();
  renderAdminList();
  renderStockAlerts();
  renderInventoryReport();
  updateAuthUI();
  renderUserList();
  renderBackupList();
  renderBackupLogs();
});















