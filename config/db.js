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
        // 在實際應用中，這裡可能需要更優雅的錯誤處理，例如重試連接或退出應用程式
        process.exit(1); // 嚴重錯誤，退出應用程式
    }
}

module.exports = connectDB; // 導出連線函數
