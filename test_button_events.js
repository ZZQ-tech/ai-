// 测试按钮事件的JavaScript脚本
console.log('=== 开始测试按钮事件 ===');

// 测试餐食标签页按钮
console.log('\n1. 测试餐食标签页按钮:');
const mealTabs = document.querySelectorAll('.meal-tab');
console.log(`找到 ${mealTabs.length} 个餐食标签页按钮`);

mealTabs.forEach((tab, index) => {
  console.log(`  按钮 ${index + 1}: ${tab.textContent.trim()}, 类名: ${tab.className}`);
  console.log(`  点击事件处理函数存在: ${!!tab.onclick}`);
  console.log(`  data-meal属性: ${tab.getAttribute('data-meal')}`);
});

// 测试添加餐食按钮
console.log('\n2. 测试添加餐食按钮:');
const addMealBtn = document.getElementById('add-meal-btn');
if (addMealBtn) {
  console.log(`  按钮存在，类名: ${addMealBtn.className}`);
  console.log(`  点击事件处理函数存在: ${!!addMealBtn.onclick}`);
} else {
  console.log('  按钮不存在');
}

// 测试添加食物按钮
console.log('\n3. 测试添加食物按钮:');
const addFoodBtns = document.querySelectorAll('.add-food-btn');
console.log(`找到 ${addFoodBtns.length} 个添加食物按钮`);

addFoodBtns.forEach((btn, index) => {
  console.log(`  按钮 ${index + 1}: 文本: ${btn.textContent.trim()}, 类名: ${btn.className}`);
  console.log(`  点击事件处理函数存在: ${!!btn.onclick}`);
  console.log(`  data-meal属性: ${btn.getAttribute('data-meal')}`);
});

// 测试页面导航函数
console.log('\n4. 测试页面导航函数:');
console.log(`navigateToPage函数存在: ${typeof navigateToPage === 'function'}`);

// 测试用户数据
console.log('\n5. 测试用户数据:');
if (typeof userData !== 'undefined') {
  console.log(`userData存在: ${!!userData}`);
  console.log(`selectedMealType: ${userData.selectedMealType}`);
}

console.log('\n=== 按钮事件测试完成 ===');
