// tests/textAnalyzer.test.js
const { countWords, findLongestWord, countLines } = require('../src/textAnalyzer');

describe('Text Analyzer Tests', () => {
    
    // Test counting words
    describe('countWords', () => {
        test('should count words in a simple sentence', () => {
            expect(countWords('Hello world')).toBe(2);
        });
        
        test('should count words with multiple spaces', () => {
            expect(countWords('Hello    world')).toBe(2);
        });
        
        test('should handle empty string', () => {
            expect(countWords('')).toBe(0);
        });
        
        test('should count words in multiple lines', () => {
            expect(countWords('Hello\nworld\ntest')).toBe(3);
        });
    });
    
    // Test finding longest word
    describe('findLongestWord', () => {
        test('should find the longest word', () => {
            expect(findLongestWord('short longer longest')).toBe('longest');
        });
        
        test('should handle single word', () => {
            expect(findLongestWord('hello')).toBe('hello');
        });
        
        test('should handle punctuation', () => {
            expect(findLongestWord('hello, wonderful world!')).toBe('wonderful');
        });
    });
    
    // Test counting lines
    describe('countLines', () => {
        test('should count single line', () => {
            expect(countLines('Hello')).toBe(1);
        });
        
        test('should count multiple lines', () => {
            expect(countLines('Line 1\nLine 2\nLine 3')).toBe(3);
        });
        
        test('should handle empty string', () => {
            expect(countLines('')).toBe(1);
        });
    });
});