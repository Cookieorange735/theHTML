const getDbConnection = require('../config/db');

const Artwork = {
  // 獲取所有藝術品資料
  getAll: async () => {
    const db = await getDbConnection();
    const query = 'SELECT id_Artwork, Artwork_title, img_url FROM Artwork'; // 假設您的表名是 Artwork
    try {
      const [rows] = await db.query(query);
      return rows;
    } catch (error) {
      throw error;
    }
  },

  // 根據 ID 獲取單一藝術品資料
  getById: async (db, id) => {
    const query = 'SELECT id_Artwork, Artwork_title, img_url FROM Artwork WHERE id_Artwork = ?';
    try {
      const [rows] = await db.query(query, [id]);
      return rows[0]; // 返回單一結果
    } catch (error) {
      throw error;
    }
  }
  // 您可以在這裡添加更多操作，例如 create, update, delete
};

module.exports = Artwork;
