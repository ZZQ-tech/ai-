const fs = require('fs');

const content = fs.readFileSync('index.html', 'utf8');
const start = content.indexOf('const foodDatabase = [');
const end = content.indexOf('];', start) + 2;
const databaseContent = content.substring(start, end);

// 计算食材数量（减去数组定义的那个大括号）
const count = (databaseContent.match(/{/g) || []).length - 1;
console.log('食材总数量:', count);

// 显示最后5种食材
const items = databaseContent.split('},\n');
const lastItems = items.slice(-5).join('},\n');
console.log('\n最后5种食材:');
console.log(lastItems);
