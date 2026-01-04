// 简单的测试脚本，用于验证按钮功能是否正常工作
console.log('=== 开始测试按钮修复 ===');

// 等待页面加载完成
window.addEventListener('DOMContentLoaded', () => {
  console.log('页面加载完成，开始测试按钮');
  
  // 测试餐食标签页按钮
  console.log('\n1. 测试餐食标签页按钮:');
  const mealTabs = document.querySelectorAll('.meal-tab');
  console.log(`找到 ${mealTabs.length} 个餐食标签页按钮`);
  
  mealTabs.forEach((tab, index) => {
    console.log(`  按钮 ${index + 1}: ${tab.textContent.trim()}`);
    console.log(`  点击事件处理函数: ${tab.onclick ? '已绑定' : '未绑定'}`);
    console.log(`  data-meal属性: ${tab.getAttribute('data-meal')}`);
  });
  
  // 测试添加餐食按钮
  console.log('\n2. 测试添加餐食按钮:');
  const addMealBtn = document.getElementById('add-meal-btn');
  if (addMealBtn) {
    console.log('  按钮存在');
    console.log(`  点击事件处理函数: ${addMealBtn.onclick ? '已绑定' : '未绑定'}`);
  } else {
    console.log('  按钮不存在');
  }
  
  // 测试添加食物按钮
  console.log('\n3. 测试添加食物按钮:');
  const addFoodBtns = document.querySelectorAll('.add-food-btn');
  console.log(`找到 ${addFoodBtns.length} 个添加食物按钮`);
  
  addFoodBtns.forEach((btn, index) => {
    console.log(`  按钮 ${index + 1}: ${btn.textContent.trim()}`);
    console.log(`  点击事件处理函数: ${btn.onclick ? '已绑定' : '未绑定'}`);
    console.log(`  data-meal属性: ${btn.getAttribute('data-meal')}`);
  });
  
  // 测试页面导航函数
  console.log('\n4. 测试页面导航函数:');
  console.log(`  navigateToPage函数: ${typeof navigateToPage}`);
  
  // 测试用户数据
  console.log('\n5. 测试用户数据:');
  console.log(`  userData: ${typeof userData}`);
  if (typeof userData !== 'undefined') {
    console.log(`  selectedMealType: ${userData.selectedMealType}`);
  }
  
  console.log('\n=== 测试完成 ===');
});
