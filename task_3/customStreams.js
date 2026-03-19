// Шлях: ./streams/customStreams.js
const { Transform } = require('stream');

class UpperCaseStream extends Transform {
    _transform(chunk, encoding, callback) {
        this.push(chunk.toString().toUpperCase());
        callback();
    }
}

class StatsStream extends Transform {
    _transform(chunk, encoding, callback) {
        const text = chunk.toString();
        const cleanText = text.replace(/\r?\n|\r/g, '');
        const charCount = cleanText.length;
        const wordCount = cleanText.split(/\s+/).filter(word => word.length > 0).length;

        const statsMessage = `\n[Статистика -> Символів: ${charCount}, Слів: ${wordCount}]\n\n`;
        this.push(text + statsMessage);
        callback();
    }
}

class HighlightStream extends Transform {
    constructor(keywordColors, numberColor = '\x1b[33m') {
        super();
        this.keywordColors = keywordColors;
        this.numberColor = numberColor;
        this.resetColor = '\x1b[0m';
    }

    _transform(chunk, encoding, callback) {
        const words = chunk.toString().split(/(\b|\s+)/);
        const highlightedText = words.map(word => {
            if (/^\d+$/.test(word)) return `${this.numberColor}${word}${this.resetColor}`;
            const lowerWord = word.toLowerCase();
            if (this.keywordColors[lowerWord]) return `${this.keywordColors[lowerWord]}${word}${this.resetColor}`;
            return word;
        }).join('');

        this.push(highlightedText);
        callback();
    }
}

// Експортуємо всі три класи як один об'єкт
module.exports = {
    UpperCaseStream,
    StatsStream,
    HighlightStream
};