const CTM_Map_Arts_Model = {
    // 獲取所有作品
    getAll: async (db) => {
        try {
            const [rows] = await db.query('SELECT * FROM ctm_map_arts ORDER BY created_at DESC');
            return rows;
        } catch (error) {
            console.error('獲取作品失敗:', error);
            throw error;
        }
    },

    // 添加新作品
    add: async (db, name, description, artwork_id, ctm_art_url = null) => {
        try {
            const [result] = await db.execute(
                'INSERT INTO ctm_map_arts (id_CTM_map, Description, Name, ctm_art_url) VALUES (?, ?, ?, ?)',
                [artwork_id, description, name, ctm_art_url]
            );
            return result.insertId;
        } catch (error) {
            console.error('添加作品失敗:', error);
            throw error;
        }
    }
};

module.exports = CTM_Map_Arts_Model;
