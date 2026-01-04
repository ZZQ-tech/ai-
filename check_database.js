const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// 连接到数据库
const dbPath = path.join(__dirname, 'nutrition.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('连接数据库失败:', err.message);
    return;
  }
  console.log('成功连接到SQLite数据库:', dbPath);
  
  // 查询所有用户
  queryAllUsers();
});

// 查询所有用户
function queryAllUsers() {
  console.log('\n===== 数据库中的用户列表 =====');
  db.all('SELECT * FROM users', [], (err, rows) => {
    if (err) {
      console.error('查询用户失败:', err.message);
      closeDatabase();
      return;
    }
    
    if (rows.length === 0) {
      console.log('数据库中没有用户数据');
    } else {
      rows.forEach((row, index) => {
        console.log(`\n用户 ${index + 1}:`);
        console.log(`  ID: ${row.id}`);
        console.log(`  姓名: ${row.name}`);
        console.log(`  邮箱: ${row.email}`);
        console.log(`  已验证: ${row.verified}`);
        console.log(`  每日目标卡路里: ${row.dailyCalorieTarget}`);
        console.log(`  创建时间: ${row.createdAt}`);
      });
    }
    
    // 查询餐食记录
    queryMealItems();
  });
}

// 查询餐食记录
function queryMealItems() {
  console.log('\n===== 数据库中的餐食记录 =====');
  db.all('SELECT * FROM meal_items', [], (err, rows) => {
    if (err) {
      console.error('查询餐食记录失败:', err.message);
      closeDatabase();
      return;
    }
    
    if (rows.length === 0) {
      console.log('数据库中没有餐食记录');
    } else {
      console.log(`共找到 ${rows.length} 条餐食记录:`);
      rows.forEach((row, index) => {
        if (index < 5) { // 只显示前5条记录
          console.log(`\n记录 ${index + 1}:`);
          console.log(`  ID: ${row.id}`);
          console.log(`  用户ID: ${row.userId}`);
          console.log(`  餐食类型: ${row.mealType}`);
          console.log(`  食物名称: ${row.foodName}`);
          console.log(`  卡路里: ${row.calories}`);
          console.log(`  日期: ${row.date}`);
        }
      });
      if (rows.length > 5) {
        console.log(`\n... 还有 ${rows.length - 5} 条记录未显示`);
      }
    }
    
    closeDatabase();
  });
}

// 关闭数据库连接
function closeDatabase() {
  db.close((err) => {
    if (err) {
      console.error('关闭数据库失败:', err.message);
      return;
    }
    console.log('\n数据库连接已关闭');
  });
}