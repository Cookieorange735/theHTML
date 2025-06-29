const express = require('express');
const router = express.Router();
const ctm_mapsController = require('../controllers/ctm_mapsController');

// 獲取所有 CTM 地圖並渲染到頁面
router.get('/CTM_Page', ctm_mapsController.getCTM_ArtPage);

// 根據 ID 獲取單一 CTM 地圖 (如果需要，這裡的路由和控制器方法可能需要調整以匹配實際用途)
// router.get('/ctm_maps/:id', ctm_mapsController.getArtworkById); // 假設 getArtworkById 是用於單一地圖

module.exports = router;
