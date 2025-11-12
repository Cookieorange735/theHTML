const express = require('express');
const router = express.Router();
const path = require('path');

// 首頁路由
router.get('/', (req, res) => {

  console.log('訪問首頁路由');

  res.render('artworkintro',
    {
      Main_title: " -- Cookie's -- Introduction --",
      Content: "Just a simple Page For Gallery Introduction",
      slogan: " -- Welcome To The Place Make By Cookie --"
    });
});

// 其他頁面路由 (CTM_Page 將由 ctm_mapsRoutes 處理)

router.get('/Other_Page', (req, res) => {

  console.log('訪問其他頁面路由');

  res.render('Other_Page',
    {
      Main_title: " -- Nothing Left here --",
      Content: "Just like void, empty, and vain...",
      slogan: "Money is not everything, but nothing is nothing."
    });
});

module.exports = router;
