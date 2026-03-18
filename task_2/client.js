const http = require('http');
const fs = require('fs');
const zlib = require('zlib');
const path = require('path');

const filePath = path.join(__dirname, 'test.txt'); // Файл, який треба відправити

// Налаштування HTTP-запиту
const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/',
    method: 'POST',
    headers: {
        'Content-Type': 'application/octet-stream',
        'Content-Encoding': 'gzip'
    }
};

const req = http.request(options, (res) => {
    res.on('data', (chunk) => {
        console.log('Відповідь сервера:', chunk.toString());
    });
});

console.log('Читання, стиснення та відправка файлу...');

// Ланцюжок: Читання файлу -> Стиснення (Gzip) -> HTTP запит
fs.createReadStream(filePath)
    .pipe(zlib.createGzip())
    .pipe(req)
    .on('finish', () => {
        console.log('Відправка завершена.');
    })
    .on('error', (err) => {
        console.error('Помилка клієнта:', err);
    });