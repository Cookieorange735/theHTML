// server.js
const express = require('express');
const app = express();
const fs = require('fs');
const path = require('path');
const PORT = 3000;

// 引入資料庫連線
const db = require('./config/db');

// 引入路由
const artworkRoutes = require('./routes/artworkRoutes');
const pageRoutes = require('./routes/pageRoutes'); // 引入頁面路由

// 提供 public 資料夾的靜態資源
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views')); // 設定視圖目錄

app.use(express.static(path.join(__dirname, 'public'))); // 提供 public 資料夾的靜態資源
app.use('/api', artworkRoutes); // 掛載藝術品相關路由
app.use(express.json()); // 解析 JSON 請求體

app.use('/', pageRoutes); // 掛載頁面相關路由

// 範例：使用資料庫連線執行查詢
app.get('/api/test-db', (req, res) => {
  db.query('SELECT 1 + 1 AS solution', (error, results, fields) => {
    if (error) {
      res.status(500).send('資料庫查詢失敗: ' + error.message);
      return;
    }
    res.json(results[0].solution);
  });
});

// 啟動伺服器
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
