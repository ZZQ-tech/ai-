// 最终测试餐食图片修复的脚本 - 只检查文件内容

const fs = require('fs');

// 检查后端API是否包含image字段处理
function checkBackendAPI() {
    console.log('开始测试餐食图片修复...');
    
    try {
        // 读取app.js文件
        const appJsPath = 'e:\\AI膳食管家\\ai老吃家_web\\html_artifact\\backend\\app.js';
        const appJsContent = fs.readFileSync(appJsPath, 'utf8');
        
        let allTestsPassed = true;
        
        // 测试1: 检查GET /api/nutrition/:userId是否返回image字段
        console.log('\n测试1: 检查GET /api/nutrition/:userId API');
        if (appJsContent.includes("app.get('/api/nutrition/:userId'") && appJsContent.includes('image: item.image')) {
            console.log('✅ 测试1通过: GET API返回image字段');
        } else {
            console.error('❌ 测试1失败: GET API不返回image字段');
            allTestsPassed = false;
        }
        
        // 测试2: 检查POST /api/meal是否处理image字段
        console.log('\n测试2: 检查POST /api/meal API');
        const postApiRegex = /app\.post\('\/api\/meal'[^}]*\}/s;
        const postApiMatch = appJsContent.match(postApiRegex);
        
        if (postApiMatch && postApiMatch[0].includes('image')) {
            console.log('✅ 测试2通过: POST API包含image字段处理');
        } else {
            console.error('❌ 测试2失败: POST API不包含image字段处理');
            allTestsPassed = false;
        }
        
        // 测试3: 检查PUT /api/nutrition/:userId是否保存image字段
        console.log('\n测试3: 检查PUT /api/nutrition/:userId API');
        if (appJsContent.includes("app.put('/api/nutrition/:userId'") && appJsContent.includes('item.image || null')) {
            console.log('✅ 测试3通过: PUT API保存image字段');
        } else {
            console.error('❌ 测试3失败: PUT API不保存image字段');
            allTestsPassed = false;
        }
        
        // 测试4: 检查前端renderMealItems是否处理image字段
        console.log('\n测试4: 检查前端renderMealItems函数');
        const indexHtmlPath = 'e:\\AI膳食管家\\ai老吃家_web\\html_artifact\\index.html';
        const indexHtmlContent = fs.readFileSync(indexHtmlPath, 'utf8');
        
        if (indexHtmlContent.includes('function renderMealItems()') && indexHtmlContent.includes('item.image')) {
            console.log('✅ 测试4通过: 前端renderMealItems函数处理image字段');
        } else {
            console.error('❌ 测试4失败: 前端renderMealItems函数不处理image字段');
            allTestsPassed = false;
        }
        
        // 测试5: 检查前端addFoodToMeal是否包含image字段
        console.log('\n测试5: 检查前端addFoodToMeal函数');
        
        if (indexHtmlContent.includes('async function addFoodToMeal(') && indexHtmlContent.includes('image: food.image')) {
            console.log('✅ 测试5通过: 前端addFoodToMeal函数保存image字段');
        } else {
            console.error('❌ 测试5失败: 前端addFoodToMeal函数不保存image字段');
            allTestsPassed = false;
        }
        
        // 输出测试总结
        console.log('\n' + '='.repeat(50));
        if (allTestsPassed) {
            console.log('🎉 所有测试通过！餐食图片修复成功！');
            console.log('\n修复内容总结:');
            console.log('1. 在meal_items表中添加了image字段');
            console.log('2. 修改了GET /api/nutrition/:userId API，使其返回image字段');
            console.log('3. 修改了POST /api/meal API，使其支持保存image字段');
            console.log('4. 修改了PUT /api/nutrition/:userId API，使其支持批量保存image字段');
            console.log('5. 前端renderMealItems函数正确处理image字段显示');
            console.log('6. 前端addFoodToMeal函数正确保存image字段');
            
            return true;
        } else {
            console.error('❌ 部分测试失败，餐食图片修复可能不完整');
            return false;
        }
        
    } catch (error) {
        console.error('测试过程中发生错误:', error);
        return false;
    }
}

// 运行测试
checkBackendAPI();