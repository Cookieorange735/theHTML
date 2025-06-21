const db = require('../config/db'); // 引入資料庫連線

const Artwork = {
  // 獲取所有藝術品資料
  getAll: (callback) => {
    const query = 'SELECT id_Artwork, Artwork_title, img_url FROM Artwork'; // 假設您的表名是 Artwork
    db.query(query, (error, results) => {
      if (error) {
        return callback(error, null);
      }
      callback(null, results);
    });
  },

  // 根據 ID 獲取單一藝術品資料
  getById: (id, callback) => {
    const query = 'SELECT id_Artwork, Artwork_title, img_url FROM Artwork WHERE id_Artwork = ?';
    db.query(query, [id], (error, results) => {
      if (error) {
        return callback(error, null);
      }
      callback(null, results[0]); // 返回單一結果
    });
  }
  // 您可以在這裡添加更多操作，例如 create, update, delete
};

module.exports = Artwork;
