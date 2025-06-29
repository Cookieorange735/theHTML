const Comment = require('../models/commentsModel');

const commentController = {
    // 獲取所有留言
    getComments: async (req, res) => {
        try {
            const comments = await Comment.getAll();
            res.json(comments);
        } catch (error) {
            res.status(500).json({ message: '獲取留言失敗', error: error.message });
        }
    },

    // 添加新留言
    addComment: async (req, res) => {
        const { author, content, artwork_id } = req.body;
        if (!author || !content) {
            return res.status(400).json({ message: '作者和內容為必填項' });
        }
        try {
            const newCommentId = await Comment.add(author, content, artwork_id);
            res.status(201).json({ message: '留言添加成功', id: newCommentId });
        } catch (error) {
            res.status(500).json({ message: '添加留言失敗', error: error.message });
        }
    }
};

module.exports = commentController;
