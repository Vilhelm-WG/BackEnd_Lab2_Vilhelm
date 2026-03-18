const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
    // 1. Отримуємо параметри запиту
    const queryObject = url.parse(req.url, true).query;

    // Встановлюємо кодування, щоб текст відображався коректно
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });

    // 2. Перевіряємо наявність параметра "name"
    if (queryObject.name) {
        res.end(`Hello ${queryObject.name}`);
    } else {
        res.end("You should provide name parameter");
    }
});

// 3. Запускаємо сервер на порту 3000
server.listen(3000, () => {
    console.log('Сервер запущено на http://localhost:3000');
});