// server.js
const express = require('express');
const app = express();
const fs = require('fs');
const path = require('path');
const PORT = 3000;

// 引入資料庫連線
const db = require('./config/db');
// 引入控制器
const artworkController = require('./controllers/artworkController');

// 提供 public 資料夾的靜態資源
app.use(express.static('public'));

// API: 提供 artworks.json 資料 (舊的，可以移除或修改為從資料庫獲取)
// app.get('/api/artworks', (req, res) => {
//   const dataPath = path.join(__dirname, 'data', 'artworks.json');
//   fs.readFile(dataPath, 'utf8', (err, data) => {
//     if (err) {
//       res.status(500).send('Failed to read data');
//     } else {
//       res.json(JSON.parse(data));
//     }
//   });
// });

// 新增路由，使用 artworkController 處理藝術品資料
app.get('/api/artworks', artworkController.getArtworksPage); // 獲取所有藝術品
app.get('/api/artworks/:id', artworkController.getArtworkById); // 根據 ID 獲取單一藝術品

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
