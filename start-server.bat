@echo off
cd /d "C:\Users\Ibrahim Hassan\Desktop\WEB\server"
if not exist "node_modules" (
  echo Installing dependencies...
  npm install
)
echo Starting server...
npm start
