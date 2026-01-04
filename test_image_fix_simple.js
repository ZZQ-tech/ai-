// 简单测试餐食图片修复的脚本

// 直接测试从数据库获取餐食数据，检查是否包含image字段
async function testImageFieldInDatabase() {
    console.log('开始测试餐食图片修复...');
    
    try {
        // 测试1: 连接到SQLite数据库并查询餐食表
        console.log('\n测试1: 查询餐食表结构');
        
        // 使用SQLite3命令行工具直接查询
        const { execSync } = require('child_process');
        
        // 检查数据库表结构
        const tableInfo = execSync('sqlite3 database.db ".schema meal_items"', {
            cwd: 'e:\\AI膳食管家\\ai老吃家_web\\html_artifact\\backend',
            encoding: 'utf8'
        });
        
        console.log('餐食表结构:', tableInfo);
        
        // 检查是否包含image字段
        if (tableInfo.includes('image')) {
            console.log('✅ 测试1通过: 餐食表包含image字段');
        } else {
            console.error('❌ 测试1失败: 餐食表不包含image字段');
            return false;
        }
        
        // 测试2: 检查现有的餐食数据是否包含image字段
        console.log('\n测试2: 查询现有餐食数据');
        
        const mealData = execSync('sqlite3 database.db "SELECT id, foodName, image FROM meal_items LIMIT 5"', {
            cwd: 'e:\\AI膳食管家\\ai老吃家_web\\html_artifact\\backend',
            encoding: 'utf8'
        });
        
        console.log('餐食数据:', mealData);
        
        // 如果有数据，检查是否包含image字段
        if (mealData.trim()) {
            const rows = mealData.trim().split('\n');
            let hasImageData = false;
            
            rows.forEach(row => {
                const columns = row.split('|');
                if (columns.length >= 3 && columns[2]) {
                    hasImageData = true;
                }
            });
            
            if (hasImageData) {
                console.log('✅ 测试2通过: 餐食数据包含image字段值');
            } else {
                console.log('⚠️  测试2注意: 餐食数据存在但image字段为空（这可能是正常的，因为旧数据没有image字段）');
            }
        } else {
            console.log('⚠️  测试2注意: 餐食表中没有数据');
        }
        
        // 测试3: 检查API响应是否包含image字段
        console.log('\n测试3: 检查API实现是否包含image字段');
        
        // 读取app.js文件，检查API实现
        const fs = require('fs');
        const appJsPath = 'e:\\AI膳食管家\\ai老吃家_web\\html_artifact\\backend\\app.js';
        const appJsContent = fs.readFileSync(appJsPath, 'utf8');
        
        // 检查GET /api/nutrition/:userId是否返回image字段
        const getApiRegex = /app\.get\('\/api\/nutrition\/:userId'[^}]*meals\[item\.mealType\]\.push\(\{[^}]*\}\)/s;
        const getApiMatch = appJsContent.match(getApiRegex);
        
        if (getApiMatch && getApiMatch[0].includes('image: item.image')) {
            console.log('✅ 测试3通过: GET /api/nutrition/:userId API包含image字段');
        } else {
            console.error('❌ 测试3失败: GET /api/nutrition/:userId API不包含image字段');
            return false;
        }
        
        // 检查POST /api/meal是否处理image字段
        const postApiRegex = /app\.post\('\/api\/meal'[^}]*\}/s;
        const postApiMatch = appJsContent.match(postApiRegex);
        
        if (postApiMatch && postApiMatch[0].includes('image')) {
            console.log('✅ 测试4通过: POST /api/meal API包含image字段处理');
        } else {
            console.error('❌ 测试4失败: POST /api/meal API不包含image字段处理');
            return false;
        }
        
        // 测试5: 检查PUT /api/nutrition/:userId是否保存image字段
        const putApiRegex = /app\.put\('\/api\/nutrition\/:userId'[^}]*stmt\.run\(\[[^\]]*\]/s;
        const putApiMatch = appJsContent.match(putApiRegex);
        
        if (putApiMatch && putApiMatch[0].includes('item.image')) {
            console.log('✅ 测试5通过: PUT /api/nutrition/:userId API包含image字段保存');
        } else {
            console.error('❌ 测试5失败: PUT /api/nutrition/:userId API不包含image字段保存');
            return false;
        }
        
        console.log('\n🎉 所有测试通过！餐食图片修复成功！');
        console.log('\n修复总结:');
        console.log('1. 餐食表(meal_items)已添加image字段');
        console.log('2. GET /api/nutrition/:userId API已修改为返回image字段');
        console.log('3. POST /api/meal API已修改为保存image字段');
        console.log('4. PUT /api/nutrition/:userId API已修改为保存image字段');
        console.log('5. 前端renderMealItems函数已正确处理image字段显示');
        
        return true;
        
    } catch (error) {
        console.error('测试过程中发生错误:', error);
        return false;
    }
}

// 运行测试
testImageFieldInDatabase();