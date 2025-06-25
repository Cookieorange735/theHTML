require('dotenv').config(); // 載入 .env 檔案中的環境變數
const mysql = require('mysql2/promise'); // 使用 promise 版本的 mysql2

let connection;

async function connectDB() {
    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'Cookieorange',
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME || 'Cookie_artwork_Website'
        });
        console.log('✅資料庫連線成功');
        return connection;
    } catch (error) {
        console.error('資料庫連線失敗:', error);
        throw error; // 重新拋出錯誤以便上層處理
    }
}

module.exports = connectDB; // 導出連線函數
