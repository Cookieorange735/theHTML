const Digital_Art_Model = {
    // 獲取所有數位藝術品
    getAll: async (db) => {
        try {
            
            const [rows] = await db.query('SELECT * FROM digital_arts ORDER BY created_at DESC');
            return rows;
        } catch (error) {
            console.error('獲取數位藝術品失敗:', error);
            throw error;
        }
    },

    // 添加新數位藝術品 (修正版)
    /**
     * @param {object} db - 資料庫連線物件
     * @param {object} artworkData - 包含藝術品資料的物件
     * 
     * @param {string} artworkData.title - 藝術品標題
     * @param {string} artworkData.introduction - 藝術品介紹
     * @param {string} artworkData.imageUrl - 藝術品圖片 URL
     * @param {string} artworkData.category - 藝術品分類
     * @param {string} artworkData.creationDate - 藝術品創作日期 (例如 '2025-01-30')
     */

    add: async (db, artworkData) => {
        try{
            const { tilte, introduction, imageUrl, category, creationDate } = artworkData;

            const [result] = await db.execute(
                "INSERT INTO digital_arts (Name, Artwork_Introduction, digital_art_url, Category, Creation_date) VALUES (?, ?, ?, ?, ?)",
                [tilte, introduction, imageUrl, category, creationDate]
            );
            return result.insertId;
        }catch (error) {
            console.error('Fail to add digital artwork', error);
            throw error;
        }
    }
};

module.exports = Digital_Art_Model;
