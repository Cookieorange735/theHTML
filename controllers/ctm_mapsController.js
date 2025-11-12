const CTM_artworks = require('../models/ctm_mapsModel'); // 引入 ctm_map 模型

const CTM_ArtController = {
  // 獲取所有藝術品並渲染到頁面 (如果使用 EJS 等模板引擎)
  getCTM_ArtPage: async (req, res) => {
    try {
      const rawCTM_artworks = await CTM_artworks.getAll(req.db); // 獲取原始 CTM 地圖資料

      // 將原始資料映射為 CTM_Page.ejs 模板所需的格式
      const map_Artworks = rawCTM_artworks.map(item => ({
        id_Artwork: item.id_CTM_map,
        Artwork_title: item.Name,
        img_url: item.ctm_art_url,
        // 如果需要，也可以映射 Descrption
        // Artwork_description: item.Descrption
      }));

      console.log('傳遞給 CTM_Page.ejs 的 map_Artworks'); // 添加日誌

      // 渲染 'CTM_Page.ejs' 視圖，並傳遞映射後的資料和頁面標題
      res.render('CTM_Page', {
        Main_title: "-- Adventure Stories Create By Yourself --",
        Content: " Construct By INSANE Imaginative CTM Creators ",
        slogan: " -- ...The HUGE, MIND-BLOWING maps In Minecraft Worlds... --",
        artworks: map_Artworks
      });

    } catch (err) {
      console.error('獲取藝術品資料失敗:', err);
      return res.status(500).send('無法載入藝術品資料');
    }
  },

  // 獲取單一藝術品資料 (API 接口)
  // getArtworkById: async (req, res) => {
  //   const artworkId = req.params.id; // 從 URL 參數中獲取 ID
  //   try {
  //     const artwork = await Artwork.getById(req.db, artworkId); // 將 req.db 傳遞給模型
  //     if (!artwork) {
  //       return res.status(404).send('找不到該藝術品');
  //     }
  //     res.json(artwork);
  //   } catch (err) {
  //     console.error('獲取單一藝術品資料失敗:', err);
  //     return res.status(500).send('無法載入藝術品資料');
  //   }
  // }
};

module.exports = CTM_ArtController;
