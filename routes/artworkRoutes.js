const express = require('express');
const router = express.Router();
const artworkController = require('../controllers/artworkController');

// 獲取所有藝術品
router.get('/artworks', artworkController.getArtworksPage);

// 根據 ID 獲取單一藝術品
router.get('/artworks/:id', artworkController.getArtworkById);

router.get('/', (req, res) => {
    res.render('artworkintro.ejs', { title: 'CookieWeb' });
})

module.exports = router;
