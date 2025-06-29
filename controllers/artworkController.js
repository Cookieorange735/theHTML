const Artwork = require('../models/ArtworkModel'); // 引入 Artwork 模型

const artworkController = {
  // 獲取所有藝術品並渲染到頁面 (如果使用 EJS 等模板引擎)
  getArtworksPage: async (req, res) => {
    try {
      const artworks = await Artwork.getAll(req.db); // 將 req.db 傳遞給模型
      res.render('Digital_Page',
        {
          Main_title: "Cookie Art Creativity",
          Content: "There are some digital artworks and stories.",
          slogan: " -- Cookie's -- Art Center --"
        });
      // 目前先以 JSON 形式返回，方便測試
      res.json(artworks);
    } catch (err) {
      console.error('獲取藝術品資料失敗:', err);
      return res.status(500).send('無法載入藝術品資料');
    }
  },

  // 獲取單一藝術品資料 (API 接口)
  getArtworkById: async (req, res) => {
    const artworkId = req.params.id; // 從 URL 參數中獲取 ID
    try {
      const artwork = await Artwork.getById(req.db, artworkId); // 將 req.db 傳遞給模型
      if (!artwork) {
        return res.status(404).send('找不到該藝術品');
      }
      res.json(artwork);
    } catch (err) {
      console.error('獲取單一藝術品資料失敗:', err);
      return res.status(500).send('無法載入藝術品資料');
    }
  }
};

module.exports = artworkController;
