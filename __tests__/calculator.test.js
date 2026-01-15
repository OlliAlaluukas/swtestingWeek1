import { divide } from "../src/calculator.js";

describe('divide', () => {
    it('divides two numbers', () => {
        expect(divide(4,2)).toBe(2);
    });
    it('throws when inputs are not numbers', () => {
        expect(() => divide('2','b')).toThrow('Both arguments must be numbers');       
    });
    it('throws when an argument is NaN', () => {
        expect(() => divide(NaN, 2)).toThrow('Arguments cannot be NaN');
    });
    it('throws when denominator is 0', () => {
        expect(() => divide(4,0)).toThrow('Division by zero is not allowed');
    });
});