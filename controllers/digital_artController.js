const digital_artworks = require('../models/digital_artModel'); // 引入 digital_artModel

const Digital_ArtController = {
  // 獲取所有藝術品並渲染到頁面 (如果使用 EJS 等模板引擎)
  getDigital_ArtPage: async (req, res) => {
    try {
      const rawDigital_artworks = await digital_artworks.getAll(req.db); // 獲取原始數位藝術品資料

      // 將原始資料映射為 Digital_Art_Page.ejs 模板所需的格式
      const artworks  = rawDigital_artworks.map(item => ({
        img_url: item.digital_art_url,
        Artwork_Introduction: item.Description,
        Category: item.Category,
        Creation_date: item.Creation_date,
        Uploaded_at: item.Uploaded_at,
      }));

      console.log('傳遞給 Digital_Page.ejs 的 artworks'); // 添加日誌

      // 渲染 'Digital_Page.ejs' 視圖，並傳遞映射後的資料和頁面標題
      res.render('Digital_Page', {
        Main_title: "-- Some Stories to Explore... --",
        Content: " Hope, Time, or Darkness... ",
        slogan: " --<... Somethings can be neglected, but also inescapable ...>--",
        artworks: artworks
      });

    } catch (err) {
      console.error('獲取數位藝術品資料失敗:', err);
      console.error('錯誤堆棧:', err.stack); // 添加錯誤堆棧日誌
      return res.status(500).send('無法載入數位藝術品資料: ' + err.message); // 顯示錯誤訊息
    }
  },
};

// 在 Controller 檔案中...
const handleAddArtwork = async (req, res) => {
    try {
        // 1. 建立一個資料物件 (來源可能是 req.body 表單)
        const newArtwork = {
            title: req.body.artworkTitle,
            introduction: req.body.artworkIntro,
            imageUrl: req.body.artworkImgUrl,
            category: req.body.artworkCategory,
            creationDate: req.body.artworkCreateDate
        };

        // 2. 呼叫 Model 的 add 函數，傳入 db 和 整個資料物件
        await digital_artworks.add(req.db, newArtwork);
        
        res.redirect('/Digital_Page'); // 成功後導向

    } catch (err) {
        res.status(500).send("新增失敗: " + err.message);
    }
};

module.exports = Digital_ArtController;
