// app.js
import multiply, { add, subtract, addAndLogUpper } from './mathModule.js';
import { toUpperCase, toLowerCase } from './stringModule.js';
import { findMax, reverseArray } from './arrayModule.js';

// --- Testing Math Module ---
console.log("Add:", add(5, 3));
console.log("Subtract:", subtract(10, 4));
console.log("Multiply:", multiply(4, 5));

// --- Testing String Module ---
console.log("Uppercase:", toUpperCase("hello"));
console.log("Lowercase:", toLowerCase("WORLD"));

// --- Testing Array Module ---
console.log("Max:", findMax([1, 2, 3, 4, 5]));
console.log("Reversed:", reverseArray([1, 2, 3]));

// --- Part 7: add + uppercase ---
addAndLogUpper(10, 20);

// --- Part 8: FINAL CHALLENGE ---
// Find the max, multiply it, convert result to uppercase
const numbers = [3, 9, 2, 7, 12];
const maxValue = findMax(numbers);
const multipliedValue = multiply(maxValue, 10);   // example multiplier
const finalUpper = toUpperCase(multipliedValue.toString());

console.log("Final Challenge Output:", finalUpper);
