// server.js
const express = require('express');
const app = express();
const fs = require('fs');
const path = require('path');
const PORT = 3000;

// 引入資料庫連線函數
const connectDB = require('./config/db');

// 引入路由
const artworkRoutes = require('./routes/artworkRoutes');
const pageRoutes = require('./routes/pageRoutes'); // 引入頁面路由
const commentRoutes = require('./routes/commentRoutes'); // 引入留言路由
const ctm_mapsRoutes = require('./routes/ctm_mapsRoutes'); // 引入 CTM 地圖路由

// 提供 public 資料夾的靜態資源
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views')); // 設定視圖目錄

app.use(express.static(path.join(__dirname, 'public'))); // 提供 public 資料夾的靜態資源
app.use(express.json()); // 解析 JSON 請求體

let dbConnection; // 宣告一個變數來儲存資料庫連線

// 在啟動伺服器前連接資料庫
async function startServer() {
  try {
    dbConnection = await connectDB(); // 建立資料庫連線
    
    // 將資料庫連線物件傳遞給路由和控制器
    app.use((req, res, next) => {
      req.db = dbConnection;
      next();
    });

    app.use('/api', artworkRoutes); // 掛載藝術品相關路由
    app.use('/', pageRoutes); // 掛載頁面相關路由
    app.use('/', ctm_mapsRoutes); // 掛載 CTM 地圖路由

    // 範例：使用資料庫連線執行查詢
    app.get('/api/test-db', async (req, res) => {
      try {
        const [rows, fields] = await req.db.query('SELECT 1 + 1 AS solution');
        res.json(rows[0].solution);
      } catch (error) {
        res.status(500).send('資料庫查詢失敗: ' + error.message);
      }
    });

    // 404 錯誤處理
    app.use((req, res, next) => {
      res.status(404).send("抱歉，找不到該頁面！");
    });

    // 全局錯誤處理中間件
    app.use((err, req, res, next) => {
      console.error(err.stack); // 在伺服器控制台打印錯誤堆棧
      res.status(500).send('伺服器內部錯誤！' + (process.env.NODE_ENV === 'development' ? err.stack : '')); // 在開發模式下顯示詳細錯誤
    });

    // 啟動伺服器
    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error('無法啟動伺服器，資料庫連線失敗:', error);
    process.exit(1); // 退出應用程式
  }
}

startServer(); // 呼叫函數啟動伺服器
