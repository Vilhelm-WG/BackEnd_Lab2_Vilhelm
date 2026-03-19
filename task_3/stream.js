// Шлях: ./app.js

// Імпортуємо класи з нашої директорії (використовуємо деструктуризацію)
const { UpperCaseStream, StatsStream, HighlightStream } = require('./customStreams');

// Налаштовуємо кольори для HighlightStream
const myColors = {
    'error': '\x1b[31m',   // Червоний
    'success': '\x1b[32m', // Зелений
    'info': '\x1b[36m'     // Блакитний
};

console.log('Вводьте текст. Для виходу натисніть Ctrl+C\n');


// 1. Тест UpperCase:
// process.stdin.pipe(new UpperCaseStream()).pipe(process.stdout);

// 2. Тест Статистики:
//process.stdin.pipe(new StatsStream()).pipe(process.stdout);

// 3. Тест Підсвічування:
process.stdin.pipe(new HighlightStream(myColors)).pipe(process.stdout);