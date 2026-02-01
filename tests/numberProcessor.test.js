// tests/numberProcessor.test.js
const { calculateSum, findHighest, findLowest, calculateAverage } = require('../src/numberProcessor');

describe('Number Processor Tests', () => {
    
    // Test calculating sum
    describe('calculateSum', () => {
        test('should calculate sum of positive numbers', () => {
            expect(calculateSum([1, 2, 3, 4, 5])).toBe(15);
        });
        
        test('should handle negative numbers', () => {
            expect(calculateSum([-1, -2, -3])).toBe(-6);
        });
        
        test('should handle empty array', () => {
            expect(calculateSum([])).toBe(0);
        });
        
        test('should handle single number', () => {
            expect(calculateSum([42])).toBe(42);
        });
    });
    
    // Test finding highest
    describe('findHighest', () => {
        test('should find highest number', () => {
            expect(findHighest([1, 5, 3, 9, 2])).toBe(9);
        });
        
        test('should handle negative numbers', () => {
            expect(findHighest([-1, -5, -3])).toBe(-1);
        });
        
        test('should handle single number', () => {
            expect(findHighest([42])).toBe(42);
        });
    });
    
    // Test finding lowest
    describe('findLowest', () => {
        test('should find lowest number', () => {
            expect(findLowest([1, 5, 3, 9, 2])).toBe(1);
        });
        
        test('should handle negative numbers', () => {
            expect(findLowest([-1, -5, -3])).toBe(-5);
        });
        
        test('should handle single number', () => {
            expect(findLowest([42])).toBe(42);
        });
    });
    
    // Test calculating average
    describe('calculateAverage', () => {
        test('should calculate average correctly', () => {
            expect(calculateAverage([1, 2, 3, 4, 5])).toBe(3);
        });
        
        test('should handle decimals', () => {
            expect(calculateAverage([1, 2, 3])).toBe(2);
        });
        
        test('should handle empty array', () => {
            expect(calculateAverage([])).toBe(0);
        });
        
        test('should handle single number', () => {
            expect(calculateAverage([42])).toBe(42);
        });
    });
});