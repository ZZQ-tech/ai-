const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8081;
const publicDirectory = __dirname;

// 创建HTTP服务器
const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);

  // 解析请求URL
  let filePath = req.url === '/' ? '/index.html' : req.url;
  filePath = path.join(publicDirectory, filePath);

  // 设置MIME类型
  const extname = String(path.extname(filePath)).toLowerCase();
  const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.wav': 'audio/wav',
    '.mp4': 'video/mp4',
    '.woff': 'application/font-woff',
    '.ttf': 'application/font-ttf',
    '.eot': 'application/vnd.ms-fontobject',
    '.otf': 'application/font-otf',
    '.wasm': 'application/wasm'
  };

  const contentType = mimeTypes[extname] || 'application/octet-stream';

  // 读取文件并返回响应
  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        // 文件不存在，返回自定义404页面
        const error404Path = path.join(publicDirectory, '/404.html');
        fs.readFile(error404Path, (err, customContent) => {
          if (err) {
            // 如果404.html也不存在，返回简单的404消息
            res.writeHead(404, { 'Content-Type': 'text/html' });
            res.end('<h1>404 Not Found</h1>', 'utf-8');
          } else {
            // 返回自定义404页面
            res.writeHead(404, { 'Content-Type': 'text/html' });
            res.end(customContent, 'utf-8');
          }
        });
      } else {
        // 服务器错误
        res.writeHead(500);
        res.end('Sorry, check with the site admin for error: ' + error.code, 'utf-8');
      }
    } else {
      // 成功响应
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

// 启动服务器
server.listen(PORT, () => {
  console.log(`预览服务器已启动，访问地址: http://localhost:${PORT}`);
  console.log(`按 Ctrl+C 停止服务器`);
});
