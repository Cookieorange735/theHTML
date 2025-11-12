const express = require('express');
const router = express.Router();
const digital_ArtController = require('../controllers/digital_artController');

// 獲取所有數位藝術品並渲染到頁面
router.get('/Digital_Page', digital_ArtController.getDigital_ArtPage);
// 根據 ID 獲取單一數位藝術品 (如果需要，這裡的路由和控制器方法可能需要調整以匹配實際用途)
// router.get('/digital_art/:id', digital_ArtController.getArtworkById); // 假設 getArtworkById 是用於單一藝術品

module.exports = router;
