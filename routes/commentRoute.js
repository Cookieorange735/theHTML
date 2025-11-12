const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');

// 獲取所有留言
router.get('/comments', commentController.getComments);

// 添加新留言
router.post('/comments', commentController.addComment);

module.exports = router;
