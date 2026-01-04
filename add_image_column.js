const sqlite3 = require('sqlite3').verbose();
const path = require('path');

console.log('开始执行添加image字段的脚本...');

// 连接到数据库
const dbPath = path.join(__dirname, 'nutrition.db');
console.log('数据库路径:', dbPath);

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('连接数据库失败:', err.message);
    return;
  }
  console.log('成功连接到SQLite数据库');
  
  // 为餐食表添加image字段
  addImageColumn();
});

// 为餐食表添加image字段
function addImageColumn() {
  console.log('开始为meal_items表添加image字段...');
  
  db.run(
    'ALTER TABLE meal_items ADD COLUMN image TEXT DEFAULT NULL',
    (err) => {
      if (err) {
        if (err.code === 'SQLITE_ERROR' && err.message.includes('duplicate column name')) {
          console.log('image字段已经存在，无需重复添加');
        } else {
          console.error('添加image字段失败:', err.message);
        }
      } else {
        console.log('成功为meal_items表添加image字段');
      }
      
      // 关闭数据库连接
      closeDatabase();
    }
  );
}

// 关闭数据库连接
function closeDatabase() {
  db.close((err) => {
    if (err) {
      console.error('关闭数据库失败:', err.message);
      return;
    }
    console.log('数据库连接已关闭');
  });
}