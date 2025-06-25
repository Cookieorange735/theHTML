const express = require('express');
const router = express.Router();
const path = require('path');

// 首頁路由
router.get('/', (req, res) => {
  res.render('artworkintro', { slogan: " -- Cookie's -- Art Center --" }); // 假設 artworkintro.ejs 是首頁，並傳遞動態標語
});

// 其他頁面路由
router.get('/CTM_Page', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/CTM_Page.html'));
});

router.get('/Digintal_Page', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/Digintal_Page.html'));
});

router.get('/Other_Page', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/Other_Page.html'));
});

// router.get('/languageTest', (req, res) => {
//   res.sendFile(path.join(__dirname, '../views/languageTest.html'));
// });

module.exports = router;
