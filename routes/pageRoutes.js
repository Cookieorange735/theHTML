const express = require('express');
const router = express.Router();
const path = require('path');

// 首頁路由
router.get('/', (req, res) => {
  res.render('artworkintro',
    {
      Main_title: " -- Cookie's -- Introduction --",
      Content: "Just a simple Page For Gallery Introduction",
      slogan: " -- Welcome To The Place Make By Cookie --"
    });
});

// 其他頁面路由
router.get('/CTM_Page', (req, res) => {
  res.render('CTM_Page',
    {
      Main_title: "-- Adventure Stories Create By Yourself... --",
      Content: " Construct By INSAME Imaginative CTM Creaters ",
      slogan: " -- ...The HUGE, MIND-BLOWING maps In Minecraft Worlds... --"
    }); // 渲染 CTM_Page.html (作為 EJS 模板)
});

router.get('/Digital_Page', (req, res) => { // 注意：這裡將 Digital_Page 改為 Digital_Page 以匹配常見拼寫
  res.render('Digital_Page',
    {
      Main_title: "Cookie Art Creativity",
      Content: "There are some digital artworks and stories.",
      slogan: " -- Cookie's -- Art Center --"
    });
});

router.get('/Other_Page', (req, res) => {
  res.render('Other_Page',
    {
      Main_title: " -- Nothing Left here --",
      Content: "Just like void, empty, and vain...",
      slogan: "Money is not everything, but nothing is nothing."
    });
});

module.exports = router;
