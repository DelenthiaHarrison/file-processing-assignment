// src/numberProcessor.js
const fs = require('fs');

// Function 1: Calculate sum of all numbers
function calculateSum(numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}

// Function 2: Find the highest number
function findHighest(numbers) {
    return Math.max(...numbers);
}

// Function 3: Find the lowest number
function findLowest(numbers) {
    return Math.min(...numbers);
}

// Function 4: Calculate average
function calculateAverage(numbers) {
    if (numbers.length === 0) return 0;
    return calculateSum(numbers) / numbers.length;
}

// Test the functions with actual file
if (require.main === module) {
    // Read the numbers file
    const fileContent = fs.readFileSync('data/sample-numbers.txt', 'utf-8');
    
    // Convert text to array of numbers
    const numbers = fileContent
        .split('\n')
        .map(line => line.trim())
        .filter(line => line.length > 0)
        .map(line => parseFloat(line));
    
    console.log('=== Analyzing sample-numbers.txt ===');
    console.log('Numbers:', numbers);
    console.log('Sum:', calculateSum(numbers));
    console.log('Highest:', findHighest(numbers));
    console.log('Lowest:', findLowest(numbers));
    console.log('Average:', calculateAverage(numbers));
}

// Export functions
module.exports = {
    calculateSum,
    findHighest,
    findLowest,
    calculateAverage
};