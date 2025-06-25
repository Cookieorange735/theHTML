const getDbConnection = require('../config/db');

const Comment = {
    // 獲取所有留言
    getAll: async () => {
        const connection = await getDbConnection();
        try {
            const [rows] = await connection.query('SELECT * FROM comments ORDER BY created_at DESC');
            return rows;
        } catch (error) {
            console.error('獲取留言失敗:', error);
            throw error;
        } finally {
            // 注意：這裡不關閉連接，因為連接是單例模式，應該在應用程式生命週期結束時關閉
            // connection.release(); // 如果使用連接池，則釋放連接
        }
    },

    // 添加新留言
    add: async (author, content, artwork_id = null) => {
        const connection = await getDbConnection();
        try {
            const [result] = await connection.execute(
                'INSERT INTO comments (author, content, artwork_id) VALUES (?, ?, ?)',
                [author, content, artwork_id]
            );
            return result.insertId;
        } catch (error) {
            console.error('添加留言失敗:', error);
            throw error;
        } finally {
            // connection.release();
        }
    }
};

module.exports = Comment;
