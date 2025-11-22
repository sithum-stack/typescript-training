// ============================================
// 05: FUNCTIONS - Type-Safe Function Writing
// ============================================

export {};

console.log("⚡ Exercise 5: Functions\n");

// ============================================
// PART 1: Basic Function Typing
// ============================================

// Explicit parameter and return types
function add(a: number, b: number): number {
  return a + b;
}

function greet(name: string): string {
  return `Hello, ${name}!`;
}

console.log("Add:", add(5, 3));
console.log("Greet:", greet("John"));

// ✅ TODO 1: Create typed functions
// Create these functions:
// - multiply(a: number, b: number): number
// - isEven(num: number): boolean
// - capitalize(str: string): string (make first letter uppercase)

// Your code here:


// ============================================
// PART 2: Optional Parameters
// ============================================

function greetWithAge(name: string, age?: number): string {
  if (age !== undefined) {
    return `Hello ${name}, you are ${age} years old`;
  }
  return `Hello ${name}`;
}

console.log("\n" + greetWithAge("Alice"));
console.log(greetWithAge("Bob", 25));

// ✅ TODO 2: Optional parameters
// Create a function formatMessage(message: string, prefix?: string, suffix?: string): string
// - If prefix is provided, add it before the message
// - If suffix is provided, add it after the message
// - Test with different combinations

// Your code here:


// ============================================
// PART 3: Default Parameters
// ============================================

function power(base: number, exponent: number = 2): number {
  return Math.pow(base, exponent);
}

console.log("\nPower (default):", power(5));      // 25
console.log("Power (custom):", power(5, 3));      // 125

// ✅ TODO 3: Default parameters
// Create a function createUser(name: string, role: string = "user", isActive: boolean = true)
// Returns an object with these properties
// Test with different parameter combinations

// Your code here:


// ============================================
// PART 4: Rest Parameters
// ============================================

function sum(...numbers: number[]): number {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log("\nSum:", sum(1, 2, 3, 4, 5));

function joinStrings(separator: string, ...strings: string[]): string {
  return strings.join(separator);
}

console.log("Join:", joinStrings(" - ", "apple", "banana", "cherry"));

// ✅ TODO 4: Rest parameters
// Create these functions:
// - maximum(...numbers: number[]): number (returns largest number)
// - concatenate(separator: string, ...words: string[]): string

// Your code here:


// ============================================
// PART 5: Function Types
// ============================================

type MathOperation = (a: number, b: number) => number;

const addFunc: MathOperation = (a, b) => a + b;
const subtractFunc: MathOperation = (a, b) => a - b;
const multiplyFunc: MathOperation = (a, b) => a * b;

function calculate(a: number, b: number, operation: MathOperation): number {
  return operation(a, b);
}

console.log("\nCalculate:", calculate(10, 5, addFunc));

// ✅ TODO 5: Function types
// Create a type StringTransform = (str: string) => string
// Create 3 functions that match this type:
// - toUpperCase, toLowerCase, reverse
// Then create a function applyTransform(str: string, transform: StringTransform): string

// Your code here:


// ============================================
// PART 6: Void and Never
// ============================================

// void - function returns nothing
function logMessage(message: string): void {
  console.log(message);
}

// never - function never returns (throws or infinite loop)
function throwError(message: string): never {
  throw new Error(message);
}

function infiniteLoop(): never {
  while (true) {
    // Never ends
  }
}

logMessage("\nVoid function executed");

// ✅ TODO 6: Void functions
// Create these void functions:
// - printArray(arr: any[]): void (logs each element)
// - logUserInfo(user: {name: string, age: number}): void

// Your code here:


// ============================================
// PART 7: Function Overloading
// ============================================

function format(value: string): string;
function format(value: number): string;
function format(value: boolean): string;
function format(value: string | number | boolean): string {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else if (typeof value === "number") {
    return value.toFixed(2);
  } else {
    return value ? "YES" : "NO";
  }
}

console.log("\nFormat:", format("hello"));   // HELLO
console.log("Format:", format(3.14159));     // 3.14
console.log("Format:", format(true));        // YES

// ✅ TODO 7: Function overloading
// Create an overloaded function 'process':
// - process(str: string): string (returns uppercase)
// - process(num: number): number (returns num * 2)
// - process(arr: any[]): number (returns array length)

// Your code here:


// ============================================
// PART 8: Generic Functions
// ============================================

function getFirstElement<T>(arr: T[]): T | undefined {
  return arr[0];
}

const firstNumber = getFirstElement([1, 2, 3]);
const firstName = getFirstElement(["Alice", "Bob"]);

console.log("\nFirst:", firstNumber, firstName);

function identity<T>(value: T): T {
  return value;
}

const str = identity("hello");
const num = identity(42);

// ✅ TODO 8: Generic functions
// Create these generic functions:
// - getLastElement<T>(arr: T[]): T | undefined
// - reverseArray<T>(arr: T[]): T[]
// - pair<T, U>(first: T, second: U): [T, U]

// Your code here:


// ============================================
// PART 9: Callback Functions
// ============================================

function processArray(
  arr: number[],
  callback: (item: number) => number
): number[] {
  return arr.map(callback);
}

const doubled = processArray([1, 2, 3, 4], (n) => n * 2);
const squared = processArray([1, 2, 3, 4], (n) => n * n);

console.log("\nDoubled:", doubled);
console.log("Squared:", squared);

// ✅ TODO 9: Callbacks
// Create a function filterArray<T>(arr: T[], predicate: (item: T) => boolean): T[]
// Test it with:
// - Filter even numbers from [1,2,3,4,5,6]
// - Filter strings longer than 3 chars from ["hi", "hello", "hey", "world"]

// Your code here:


// ============================================
// PART 10: Arrow Functions vs Regular Functions
// ============================================

// Regular function
function regularAdd(a: number, b: number): number {
  return a + b;
}

// Arrow function
const arrowAdd = (a: number, b: number): number => {
  return a + b;
};

// Concise arrow function
const conciseAdd = (a: number, b: number): number => a + b;

console.log("\nAll add 5+3:", regularAdd(5, 3), arrowAdd(5, 3), conciseAdd(5, 3));

// ✅ TODO 10: Arrow functions
// Rewrite these as arrow functions:
// function double(n: number): number { return n * 2; }
// function isPositive(n: number): boolean { return n > 0; }
// function getLength(s: string): number { return s.length; }

// Your code here:


// ============================================
// CHALLENGE: Build a Data Processor 💪
// ============================================

// ✅ TODO 11: Complete Data Processor
// Build a data processing utility:
//
// 1. Create type Validator<T> = (value: T) => boolean
//
// 2. Create type Transformer<T, U> = (value: T) => U
//
// 3. Create function validate<T>(
//      value: T,
//      validator: Validator<T>
//    ): boolean
//
// 4. Create function transform<T, U>(
//      value: T,
//      transformer: Transformer<T, U>
//    ): U
//
// 5. Create function pipe<T, U, V>(
//      value: T,
//      transform1: Transformer<T, U>,
//      transform2: Transformer<U, V>
//    ): V
//
// 6. Test with:
//    - Validator that checks if number is positive
//    - Transformer that doubles a number
//    - Transformer that converts number to string
//    - Pipe them together: 5 -> 10 -> "10"

// Your code here:


// ============================================
// BONUS CHALLENGE: Function Composition 🚀
// ============================================

// ✅ TODO 12: Compose functions
// Create a compose function that takes multiple functions and chains them:
// compose(f, g, h)(x) === f(g(h(x)))
//
// Example:
// const addOne = (n: number) => n + 1;
// const double = (n: number) => n * 2;
// const square = (n: number) => n * n;
// const result = compose(addOne, double, square)(3); // ((3²) * 2) + 1 = 19

// Your code here:


// ============================================
// SELF-CHECK: Answer These Questions
// ============================================

/*
1. What's the difference between optional parameters and default parameters?
   Your answer:

2. When should you use function overloading?
   Your answer:

3. What's the difference between void and never?
   Your answer:

4. Why use generic functions?
   Your answer:

5. What are the benefits of explicit function types?
   Your answer:
*/

console.log("\n🎉 Exercise 5 Complete! Move to 06-classes.ts");
