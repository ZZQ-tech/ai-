// 测试食物详情页面按钮功能修复
console.log('开始测试食物详情页面按钮功能修复...');

// 模拟打开食物详情页面
function simulateOpenFoodDetail() {
  console.log('1. 模拟打开食物详情页面...');
  
  // 显示食物详情页面，隐藏搜索页面
  document.getElementById('food-detail-page').classList.remove('hidden');
  document.getElementById('search-page').classList.add('hidden');
  
  console.log('   ✅ 食物详情页面已显示');
}

// 测试返回按钮
function testBackButton() {
  console.log('\n2. 测试返回按钮功能...');
  
  // 检查返回按钮是否存在
  const backButton = document.getElementById('back-to-search');
  if (!backButton) {
    console.log('   ❌ 返回按钮不存在');
    return false;
  }
  
  console.log('   ✅ 返回按钮存在');
  
  // 模拟点击返回按钮
  backButton.click();
  
  // 检查页面切换是否成功
  const foodDetailPage = document.getElementById('food-detail-page');
  const searchPage = document.getElementById('search-page');
  
  if (foodDetailPage.classList.contains('hidden') && !searchPage.classList.contains('hidden')) {
    console.log('   ✅ 返回按钮功能正常，成功返回搜索页面');
    return true;
  } else {
    console.log('   ❌ 返回按钮功能异常，页面切换失败');
    return false;
  }
}

// 测试份量选择按钮
function testPortionButtons() {
  console.log('\n3. 测试份量选择按钮功能...');
  
  // 获取所有份量按钮
  const portionButtons = document.querySelectorAll('.portion-btn');
  if (portionButtons.length === 0) {
    console.log('   ❌ 份量选择按钮不存在');
    return false;
  }
  
  console.log(`   ✅ 份量选择按钮存在，共${portionButtons.length}个`);
  
  // 测试点击第一个按钮
  console.log('   测试点击第一个份量按钮...');
  portionButtons[0].click();
  
  // 检查是否被选中
  if (portionButtons[0].classList.contains('border-primary')) {
    console.log('   ✅ 第一个份量按钮点击后成功选中');
  } else {
    console.log('   ❌ 第一个份量按钮点击后未选中');
    return false;
  }
  
  // 测试点击第三个按钮
  console.log('   测试点击第三个份量按钮...');
  portionButtons[2].click();
  
  // 检查是否被选中
  if (portionButtons[2].classList.contains('border-primary')) {
    console.log('   ✅ 第三个份量按钮点击后成功选中');
    console.log('   ✅ 份量选择按钮功能正常');
    return true;
  } else {
    console.log('   ❌ 第三个份量按钮点击后未选中');
    return false;
  }
}

// 执行所有测试
function runAllTests() {
  console.log('\n=== 开始全面测试 ===');
  
  simulateOpenFoodDetail();
  
  const backButtonResult = testBackButton();
  
  // 再次打开食物详情页面测试份量按钮
  simulateOpenFoodDetail();
  
  const portionButtonResult = testPortionButtons();
  
  console.log('\n=== 测试结果汇总 ===');
  console.log(`返回按钮测试: ${backButtonResult ? '通过' : '失败'}`);
  console.log(`份量选择按钮测试: ${portionButtonResult ? '通过' : '失败'}`);
  
  if (backButtonResult && portionButtonResult) {
    console.log('\n🎉 所有测试通过！食物详情页面按钮功能已修复。');
  } else {
    console.log('\n❌ 部分测试失败，请检查修复。');
  }
}

// 在DOM加载完成后运行测试
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', runAllTests);
} else {
  runAllTests();
}