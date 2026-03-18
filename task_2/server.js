const http = require('http');
const fs = require('fs');
const zlib = require('zlib');
const path = require('path');

const server = http.createServer((req, res) => {
    // Шлях, куди збережемо розпакований файл
    const outputPath = path.join(__dirname, 'received_file.txt');
    const writeStream = fs.createWriteStream(outputPath);

    console.log('Отримання та розпакування файлу...');

    // Ланцюжок: Запит (стиснені дані) -> Розтискання -> Запис у файл
    req.pipe(zlib.createGunzip())
        .pipe(writeStream)
        .on('finish', () => {
            res.writeHead(200, { 'Content-Type': 'text/plain' });
            res.end('Файл успішно отримано, розпаковано та збережено.');
            console.log('Файл збережено за шляхом:', outputPath);
        })
        .on('error', (err) => {
            console.error('Помилка сервера:', err);
            res.writeHead(500);
            res.end('Помилка при обробці файлу');
        });
});

server.listen(3000, () => {
    console.log('Сервер чекає на файл на http://localhost:3000');
});