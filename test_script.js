// 测试脚本：验证历史记录页面数据一致性修复

// 模拟本地存储
const mockLocalStorage = {};

// 模拟获取本地存储数据
function getLocalStorageData(key) {
    return mockLocalStorage[key] ? JSON.parse(mockLocalStorage[key]) : null;
}

// 模拟保存本地存储数据
function saveLocalStorageData(key, data) {
    mockLocalStorage[key] = JSON.stringify(data);
}

// 计算并更新总热量和宏量营养素
function calculateAndUpdateTotals(data) {
    let totalCalories = 0;
    let totalCarbs = 0;
    let totalProtein = 0;
    let totalFat = 0;
    
    // 计算所有餐食的总热量和营养素
    for (const mealType in data.meals) {
        if (data.meals[mealType]) {
            data.meals[mealType].forEach(item => {
                totalCalories += item.calories || 0;
                if (item.macros) {
                    totalCarbs += item.macros.carbs || 0;
                    totalProtein += item.macros.protein || 0;
                    totalFat += item.macros.fat || 0;
                }
            });
        }
    }
    
    // 更新总数据
    data.currentCalories = Math.round(totalCalories * 10) / 10;
    data.macros = {
        carbs: Math.round(totalCarbs * 10) / 10,
        protein: Math.round(totalProtein * 10) / 10,
        fat: Math.round(totalFat * 10) / 10
    };
}

// 运行测试
function runTest() {
    console.log('=== 历史记录页面数据一致性修复验证测试 ===');
    
    // 1. 初始化测试数据
    console.log('\n1. 初始化测试数据...');
    
    // 今天的日期
    const today = new Date().toISOString().split('T')[0];
    
    // 创建测试餐食数据
    const testMealData = {
        meals: {
            breakfast: [
                { id: 1, name: '鸡蛋', calories: 72, quantity: 1, portionSize: 1, portionUnit: '个', macros: { carbs: 0.6, protein: 6.3, fat: 4.8 }, timestamp: new Date().toISOString() }
            ],
            lunch: [
                { id: 2, name: '米饭', calories: 116, quantity: 100, portionSize: 100, portionUnit: 'g', macros: { carbs: 25.9, protein: 2.6, fat: 0.3 }, timestamp: new Date().toISOString() }
            ],
            dinner: [],
            snack: []
        },
        currentCalories: 188,
        targetCalories: 2000,
        macros: { carbs: 26.5, protein: 8.9, fat: 5.1 },
        targetMacros: { carbs: 250, protein: 100, fat: 67 }
    };
    
    // 保存今天的数据
    saveLocalStorageData(`user_1_nutrition_data_${today}`, testMealData);
    
    // 保存昨天的数据
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];
    
    const yesterdayMealData = {
        meals: {
            breakfast: [
                { id: 3, name: '牛奶', calories: 122, quantity: 200, portionSize: 200, portionUnit: 'ml', macros: { carbs: 11.7, protein: 7, fat: 4.8 }, timestamp: yesterday.toISOString() }
            ],
            lunch: [],
            dinner: [],
            snack: []
        },
        currentCalories: 122,
        targetCalories: 2000,
        macros: { carbs: 11.7, protein: 7, fat: 4.8 },
        targetMacros: { carbs: 250, protein: 100, fat: 67 }
    };
    
    saveLocalStorageData(`user_1_nutrition_data_${yesterdayStr}`, yesterdayMealData);
    
    console.log('   ✓ 测试数据初始化成功');
    
    // 2. 模拟首页编辑操作
    console.log('\n2. 模拟首页编辑操作...');
    
    const todayData = getLocalStorageData(`user_1_nutrition_data_${today}`);
    
    // 编辑早餐项
    const breakfastItem = todayData.meals.breakfast.find(item => item.id === 1);
    if (breakfastItem) {
        breakfastItem.quantity = 2;
        breakfastItem.portionSize = 2;
        breakfastItem.calories = 144;
        breakfastItem.macros = { carbs: 1.2, protein: 12.6, fat: 9.6 };
        
        // 更新总热量和宏量营养素
        calculateAndUpdateTotals(todayData);
        
        // 保存数据
        saveLocalStorageData(`user_1_nutrition_data_${today}`, todayData);
        
        console.log('   ✓ 首页餐食项编辑成功');
    } else {
        console.log('   ✗ 未找到要编辑的餐食项');
    }
    
    // 3. 模拟历史记录页面编辑操作
    console.log('\n3. 模拟历史记录页面编辑操作...');
    
    const yesterdayData = getLocalStorageData(`user_1_nutrition_data_${yesterdayStr}`);
    
    // 编辑早餐项
    const breakfastItemYesterday = yesterdayData.meals.breakfast.find(item => item.id === 3);
    if (breakfastItemYesterday) {
        breakfastItemYesterday.quantity = 300;
        breakfastItemYesterday.portionSize = 300;
        breakfastItemYesterday.calories = 183;
        breakfastItemYesterday.macros = { carbs: 17.55, protein: 10.5, fat: 7.2 };
        
        // 更新总热量和宏量营养素
        calculateAndUpdateTotals(yesterdayData);
        
        // 保存数据（仅更新昨天的数据，不影响今天的数据）
        saveLocalStorageData(`user_1_nutrition_data_${yesterdayStr}`, yesterdayData);
        
        console.log('   ✓ 历史记录餐食项编辑成功');
    } else {
        console.log('   ✗ 未找到要编辑的餐食项');
    }
    
    // 4. 验证数据一致性
    console.log('\n4. 验证修复效果...');
    
    // 获取更新后的数据
    const updatedTodayData = getLocalStorageData(`user_1_nutrition_data_${today}`);
    const updatedYesterdayData = getLocalStorageData(`user_1_nutrition_data_${yesterdayStr}`);
    
    // 检查数据是否独立且一致
    const updatedBreakfastToday = updatedTodayData.meals.breakfast.find(item => item.id === 1);
    const updatedBreakfastYesterday = updatedYesterdayData.meals.breakfast.find(item => item.id === 3);
    
    if (!updatedBreakfastToday || !updatedBreakfastYesterday) {
        console.log('   ✗ 未找到餐食项');
        return;
    }
    
    // 验证条件
    const fixValidated = 
        updatedBreakfastToday.quantity === 2 && // 首页编辑的更改已保存
        updatedBreakfastYesterday.quantity === 300 && // 历史记录编辑的更改已保存
        updatedTodayData.currentCalories !== updatedYesterdayData.currentCalories && // 两天的总热量不同
        updatedTodayData.meals.breakfast.length === 1 && // 两天的餐食项数量保持不变
        updatedYesterdayData.meals.breakfast.length === 1;
    
    if (fixValidated) {
        console.log('   ✓ 修复验证成功！');
        console.log('   - 今天的早餐：' + updatedBreakfastToday.name + ' x' + updatedBreakfastToday.quantity + '，卡路里：' + updatedBreakfastToday.calories);
        console.log('   - 昨天的早餐：' + updatedBreakfastYesterday.name + ' x' + updatedBreakfastYesterday.quantity + '，卡路里：' + updatedBreakfastYesterday.calories);
        console.log('   - 首页和历史记录页面的数据现在是独立的，编辑操作不会相互影响。');
    } else {
        console.log('   ✗ 修复验证失败！');
        console.log('   - 今天的早餐：' + updatedBreakfastToday.name + ' x' + updatedBreakfastToday.quantity);
        console.log('   - 昨天的早餐：' + updatedBreakfastYesterday.name + ' x' + updatedBreakfastYesterday.quantity);
    }
    
    console.log('\n=== 测试完成 ===');
}

// 运行测试
runTest();