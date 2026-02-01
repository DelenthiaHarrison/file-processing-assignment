// src/textAnalyzer.js
const fs = require('fs');

// Function 1: Count total words in text
function countWords(text) {
    // Remove extra spaces and split by whitespace
    const words = text.trim().split(/\s+/);
    // Filter out empty strings
    return words.filter(word => word.length > 0).length;
}

// Function 2: Find the longest word
function findLongestWord(text) {
    const words = text.trim().split(/\s+/).filter(word => word.length > 0);
    let longest = '';
    
    for (let word of words) {
        // Remove punctuation from word for fair comparison
        const cleanWord = word.replace(/[^\w]/g, '');
        if (cleanWord.length > longest.length) {
            longest = cleanWord;
        }
    }
    
    return longest;
}

// Function 3L Count lines in text
function countLines(text) {
    // Split by newline character and count
    return text.split('\n').length;
}

// Test the functions with actual files
if (require.main === module) {
    // Read quotes.txt
    const quotesText = fs.readFileSync('data/quotes.txt', 'utf-8');
    console.log('=== Analyzing quotes.txt ===');
    console.log('Total words:', countWords(quotesText));
    console.log('Longest word:', findLongestWord(quotesText));
    console.log('Total lines:', countLines(quotesText));
    
    console.log('\n=== Analyzing sample-text.txt ===');
    // Read sample-text.txt
    const sampleText = fs.readFileSync('data/sample-text.txt', 'utf-8');
    console.log('Total words:', countWords(sampleText));
    console.log('Longest word:', findLongestWord(sampleText));
    console.log('Total lines:', countLines(sampleText));
}

//Export functions so tests can use them
module.exports = {
    countWords,
    findLongestWord,
    countLines
};