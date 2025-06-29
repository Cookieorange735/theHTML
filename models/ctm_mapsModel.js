const getDbConnection = require('../config/db');

const CTM_map_Arts = {
    // 獲取所有留言
    getAll: async () => {
        const connection = await getDbConnection();
        try {
            const [rows] = await connection.query('SELECT * FROM ctm_map_arts ORDER BY created_at DESC');
            return rows;
        } catch (error) {
            console.error('獲取作品失敗:', error);
            throw error;
        } finally {
            // 注意：這裡不關閉連接，因為連接是單例模式，應該在應用程式生命週期結束時關閉
            // connection.release(); // 如果使用連接池，則釋放連接
        }
    },

    // 添加新作品
    add: async (name, content, artwork_id, ctm_art_url = null) => {
        const connection = await getDbConnection();
        try {
            const [result] = await connection.execute(
                'INSERT INTO ctm_map_arts (id_CTM_map, Description, Name, ctm_art_url) VALUES (?, ?, ?, ?)',
                [artwork_id, content, name, ctm_art_url]
            );
            return result.insertId;
        } catch (error) {
            console.error('添加作品失敗:', error);
            throw error;
        } finally {
            // connection.release();
        }
    }
};

module.exports = CTM_map_Arts;
