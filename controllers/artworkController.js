const Artwork = require('../models/Artwork'); // 引入 Artwork 模型

const artworkController = {
  // 獲取所有藝術品並渲染到頁面 (如果使用 EJS 等模板引擎)
  getArtworksPage: (req, res) => {
    Artwork.getAll((err, artworks) => {
      if (err) {
        console.error('獲取藝術品資料失敗:', err);
        return res.status(500).send('無法載入藝術品資料');
      }
      // 假設您有一個名為 'artworklist.ejs' 的視圖來顯示藝術品列表
      // res.render('artworklist', { artworks: artworks });
      // 目前先以 JSON 形式返回，方便測試
      res.json(artworks);
    });
  },

  // 獲取單一藝術品資料 (API 接口)
  getArtworkById: (req, res) => {
    const artworkId = req.params.id; // 從 URL 參數中獲取 ID
    Artwork.getById(artworkId, (err, artwork) => {
      if (err) {
        console.error('獲取單一藝術品資料失敗:', err);
        return res.status(500).send('無法載入藝術品資料');
      }
      if (!artwork) {
        return res.status(404).send('找不到該藝術品');
      }
      res.json(artwork);
    });
  }
};

module.exports = artworkController;
