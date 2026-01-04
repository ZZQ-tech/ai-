// 测试餐食图片修复的脚本

// 模拟添加一个带有图片的餐食项
async function testAddMealWithImage() {
    console.log('开始测试添加带有图片的餐食项...');
    
    // 模拟当前用户
    const mockCurrentUser = {
        id: 'test-user-1',
        dailyCalorieTarget: 2000,
        dailyCarbsTarget: 250,
        dailyProteinTarget: 150,
        dailyFatTarget: 67
    };
    
    // 模拟食物数据
    const mockFood = {
        name: '苹果',
        calories: 52,
        carbs: 13.8,
        protein: 0.3,
        fat: 0.2,
        image: 'emoji:apple' // 使用emoji类型的图片
    };
    
    // 模拟用户数据
    const mockUserData = {
        currentCalories: 0,
        targetCalories: mockCurrentUser.dailyCalorieTarget,
        macros: { carbs: 0, protein: 0, fat: 0 },
        targetMacros: {
            carbs: mockCurrentUser.dailyCarbsTarget,
            protein: mockCurrentUser.dailyProteinTarget,
            fat: mockCurrentUser.dailyFatTarget
        },
        meals: {
            breakfast: [],
            lunch: [],
            dinner: [],
            snack: []
        }
    };
    
    try {
        // 测试1: 发送添加餐食请求到后端
        console.log('\n测试1: 发送添加餐食请求到后端');
        const addMealResponse = await fetch('http://localhost:3000/api/meal', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                mealType: 'breakfast',
                foodName: mockFood.name,
                calories: mockFood.calories,
                macros: {
                    carbs: mockFood.carbs,
                    protein: mockFood.protein,
                    fat: mockFood.fat
                },
                portionSize: 1,
                portionUnit: '份',
                image: mockFood.image
            })
        });
        
        const addMealResult = await addMealResponse.json();
        console.log('添加餐食响应:', addMealResult);
        
        if (addMealResult.success) {
            console.log('✅ 测试1通过: 餐食成功添加到后端');
        } else {
            console.error('❌ 测试1失败: 餐食添加到后端失败');
            return false;
        }
        
        // 测试2: 从后端获取营养数据
        console.log('\n测试2: 从后端获取营养数据');
        const getNutritionResponse = await fetch('http://localhost:3000/api/nutrition/test-user-1', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        const nutritionData = await getNutritionResponse.json();
        console.log('获取营养数据响应:', nutritionData);
        
        if (nutritionData.success && nutritionData.data) {
            console.log('✅ 测试2通过: 成功从后端获取营养数据');
            
            // 检查是否包含image字段
            const hasImageField = nutritionData.data.meals && 
                                  nutritionData.data.meals.breakfast && 
                                  nutritionData.data.meals.breakfast.length > 0 && 
                                  'image' in nutritionData.data.meals.breakfast[0];
            
            if (hasImageField) {
                console.log('✅ 测试3通过: 获取的餐食数据包含image字段');
                console.log('餐食图片信息:', nutritionData.data.meals.breakfast[0].image);
            } else {
                console.error('❌ 测试3失败: 获取的餐食数据不包含image字段');
                return false;
            }
        } else {
            console.error('❌ 测试2失败: 从后端获取营养数据失败');
            return false;
        }
        
        console.log('\n🎉 所有测试通过！餐食图片修复成功！');
        return true;
        
    } catch (error) {
        console.error('测试过程中发生错误:', error);
        return false;
    }
}

// 运行测试
testAddMealWithImage();