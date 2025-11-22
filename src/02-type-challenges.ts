// ============================================
// 02: TYPE CHALLENGES - Fix & Learn!
// ============================================
// Each section has intentional errors. Your job: FIX THEM! 🐛

export {};

console.log("🐛 Exercise 2: Type Challenges\n");

// ============================================
// CHALLENGE 1: Function Return Types
// ============================================

// ❌ This function says it returns a number, but returns a string
// FIX IT: Change either the return type or the return value
function getBadNumber(): number {
  return "123"; // Should this be a number or should return type change?
}

// ✅ TODO: Fix the function above, then uncomment this:
// console.log("Number:", getBadNumber());


// ============================================
// CHALLENGE 2: Array Type Mismatch
// ============================================

// ❌ This array is supposed to be only numbers
// FIX IT: Remove or convert the string elements
const mixedNumbers: number[] = [1, 2, "3", 4, "5"];

// ✅ TODO: Fix the array above, then uncomment this:
// console.log("Sum:", mixedNumbers.reduce((a, b) => a + b, 0));


// ============================================
// CHALLENGE 3: Object Type Safety
// ============================================

interface User {
  id: number;
  name: string;
  email: string;
}

// ❌ This object is missing the 'email' property
// FIX IT: Add the missing property
const incompleteUser: User = {
  id: 1,
  name: "John"
  // Missing email!
};

// ✅ TODO: Fix the object above, then uncomment this:
// console.log("User:", incompleteUser);


// ============================================
// CHALLENGE 4: Parameter Types
// ============================================

// ❌ This function is called with wrong argument types
// FIX IT: Either fix the function call or the function signature
function greet(name: string, age: number): string {
  return `Hello ${name}, you are ${age} years old`;
}

const greeting = greet(123, "25"); // Wrong types!

// ✅ TODO: Fix the function call above, then uncomment this:
// console.log(greeting);


// ============================================
// CHALLENGE 5: Null Safety
// ============================================

// ❌ This function might return null, but we're not handling it
// FIX IT: Add null check before using the result
function findUser(id: number): User | null {
  if (id === 1) {
    return { id: 1, name: "John", email: "john@example.com" };
  }
  return null;
}

const user = findUser(2);
const userName = user.name; // Might crash if user is null!

// ✅ TODO: Add proper null check above, then uncomment this:
// console.log("User name:", userName);


// ============================================
// CHALLENGE 6: Type Narrowing
// ============================================

// ❌ This function doesn't handle the string case
// FIX IT: Add type checking before operations
function double(value: string | number): number {
  return value * 2; // What if value is a string?
}

// ✅ TODO: Fix the function above, then uncomment this:
// console.log(double(5));      // Should return 10
// console.log(double("5"));    // Should convert to number first


// ============================================
// CHALLENGE 7: Optional Properties
// ============================================

interface Product {
  id: number;
  name: string;
  description?: string; // Optional!
  price: number;
}

// ❌ Trying to use optional property without checking
// FIX IT: Add check for undefined
function printProductInfo(product: Product): void {
  console.log(`${product.name}: ${product.description.toUpperCase()}`);
  // description might be undefined!
}

// ✅ TODO: Fix the function above, then uncomment this:
// const product1: Product = { id: 1, name: "Laptop", price: 999 };
// const product2: Product = { id: 2, name: "Mouse", description: "Wireless mouse", price: 25 };
// printProductInfo(product1);
// printProductInfo(product2);


// ============================================
// CHALLENGE 8: Array Operations
// ============================================

// ❌ Function expects an array, but might receive undefined
// FIX IT: Add parameter validation
function sumArray(numbers: number[]): number {
  return numbers.reduce((sum, num) => sum + num, 0);
}

const result = sumArray(undefined); // Wrong type!

// ✅ TODO: Fix the issue above


// ============================================
// CHALLENGE 9: Literal Type Constraints
// ============================================

type TrafficLight = "red" | "yellow" | "green";

// ❌ Invalid value for literal type
// FIX IT: Use one of the allowed values
const currentLight: TrafficLight = "blue";

// ✅ TODO: Fix the value above, then create a function:
// function canCross(light: TrafficLight): boolean
// Returns true only if light is "green"


// ============================================
// CHALLENGE 10: Class Type Errors
// ============================================

class Rectangle {
  constructor(public width: number, public height: number) {}
  
  area(): number {
    return this.width * this.height;
  }
}

// ❌ Wrong argument types
// FIX IT: Pass numbers instead of strings
const rect = new Rectangle("10", "20");

// ✅ TODO: Fix the constructor call above


// ============================================
// BONUS CHALLENGE: Build a Type-Safe Calculator 💪
// ============================================

// ✅ TODO: Create a calculator with these requirements:
// 1. Define a type 'Operation' that can only be: "add", "subtract", "multiply", "divide"
// 2. Create a function calculate(a: number, b: number, op: Operation): number
// 3. The function should:
//    - Perform the correct operation based on 'op'
//    - Handle division by zero (return 0 or throw error)
//    - Return the result as a number
// 4. Test all operations

// Your code here:


// ============================================
// SELF-CHECK: Answer These Questions
// ============================================

/*
1. What's the difference between 'any' and 'unknown'?
   Your answer:

2. When should you use union types (|)?
   Your answer:

3. How do you handle nullable values safely?
   Your answer:

4. What happens if you don't specify a type? (Type inference)
   Your answer:

5. Why are literal types useful?
   Your answer:
*/

console.log("\n🎉 Exercise 2 Complete! Move to 03-interfaces.ts");
