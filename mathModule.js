// mathModule.js
import { toUpperCase } from './stringModule.js';

// Named exports
export function add(a, b) {
    return a + b;
}

export function subtract(a, b) {
    return a - b;
}

// Default export (multiply)
export default function multiply(a, b) {
    return a * b;
}

// Part 7: combine math + string
export function addAndLogUpper(a, b) {
    const result = add(a, b);
    console.log(toUpperCase(result.toString()));
}