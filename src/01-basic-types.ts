// ============================================
// 01: BASIC TYPES - Your First TypeScript!
// ============================================
// Run this file: npm start (or: tsc && node dist/01-basic-types.js)

// This makes the file a module (prevents variable conflicts across files)
export {};

console.log("🎯 Exercise 1: Basic Types\n");

// ============================================
// PART 1: PRIMITIVE TYPES
// ============================================

// 1. String
const firstName: string = "John";
const lastName: string = "Doe";
const fullName: string = `${firstName} ${lastName}`;

console.log("Full Name:", fullName);

// 2. Number
const age: number = 25;
const price: number = 19.99;
const temperature: number = -5;

console.log("Age:", age);
console.log("Price:", price);

// 3. Boolean
const isActive: boolean = true;
const hasPermission: boolean = false;

console.log("Is Active:", isActive);

// ✅ TODO 1: Create your own variables
// Create a variable for:
// - your favorite color (string)
// - your lucky number (number)
// - whether you like TypeScript (boolean)

// Your code here:
const favoriteColor: string = "Gold";
const luckyNumber: number =  12;
const likesTypeScript: boolean = true;


// ============================================
// PART 2: ARRAYS
// ============================================

// Number array
const scores: number[] = [95, 87, 92, 88];
console.log("\nScores:", scores);

// String array (alternative syntax)
const colors: Array<string> = ["red", "green", "blue"];
console.log("Colors:", colors);

// ✅ TODO 2: Create your own arrays
// Create:
// - an array of your favorite foods (string[])
// - an array of important years in your life (number[])

// Your code here:
const favFood:string[]=["rice","kottu","chocolate"];
const importantYears:number[]=[2003,2010,2018,2017];

// ============================================
// PART 3: TYPE INFERENCE (TypeScript is smart!)
// ============================================

// TypeScript infers the type automatically
let inferredString = "Hello"; // TypeScript knows this is string
let inferredNumber = 42;      // TypeScript knows this is number
const inferredBoolean = true;   // TypeScript knows this is boolean

// Try uncommenting these to see the error:
//inferredString = 123;  // ❌ Error: Type 'number' is not assignable to type 'string'
//inferredNumber = "hi"; // ❌ Error: Type 'string' is not assignable to type 'number'

console.log("\n✅ Type inference works!");

// ============================================
// PART 4: UNION TYPES
// ============================================

// A variable that can be multiple types
let id: string | number;

id = "ABC123";
console.log("\nID as string:", id);

id = 12345;
console.log("ID as number:", id);

// Try uncommenting this:
// id = true; // ❌ Error: Type 'boolean' is not assignable

// ✅ TODO 3: Create a union type variable
// Create a variable 'result' that can be either a string or a number
// Assign it a string value, then reassign it to a number

// Your code here:
let result: string|number;
result="failed";


// ============================================
// PART 5: LITERAL TYPES (Specific values only!)
// ============================================

type Status = "active" | "inactive" | "pending";

let userStatus: Status = "active";
console.log("\nUser Status:", userStatus);

userStatus = "pending"; // ✅ OK

// Try uncommenting this:
// userStatus = "unknown"; // ❌ Error: not in the allowed values

// ✅ TODO 4: Create a literal type
// Create a type 'Priority' that can only be: "low", "medium", "high"
// Then create a variable of that type

// Your code here:
type Priority="low"|"medium"|"high";

const needofData : Priority="high";

// ============================================
// PART 6: ANY vs UNKNOWN (Safety matters!)
// ============================================

// ❌ ANY - Not recommended (defeats purpose of TypeScript)
let anything: any = "hello";
anything = 123;
anything = true;
//anything.fakeMethod(); // ❌ This would crash at runtime! (commented to let exercise complete)

if (typeof anything === "string") {
  console.log("\nUnknown value (safely):", anything.toUpperCase());
}

// ✅ UNKNOWN - Better choice (type-safe)
let unknown: unknown = "hello";

// Must check type before using
if (typeof unknown === "string") {
  console.log("\nUnknown value (safely):", unknown.toUpperCase());
}

// ✅ TODO 5: Practice with unknown
// Create a variable of type 'unknown' and assign it a number
// Then safely multiply it by 2 (with type checking)

// Your code here:
let myCar:unknown=1000000;
if(typeof myCar==='number'){
    console.log("\n")
}
// ============================================
// PART 7: NULL and UNDEFINED
// ============================================

let maybeString: string | null = "hello";
maybeString = null; // ✅ OK

let maybeNumber: number | undefined = 42;
maybeNumber = undefined; // ✅ OK

console.log("\n✅ Null and undefined handled!");

// ============================================
// CHALLENGE: Fix the Type Errors! 🐛
// ============================================

// Uncomment each line one at a time and fix the type error

// 1. const greeting: string = 123;

// 2. const numbers: number[] = [1, 2, "3", 4];

// 3. let status: "online" | "offline" = "away";

// 4. function add(a: number, b: number): number {
//      return a + b;
//    }
//    add(5, "10");

// ============================================
// FINAL CHALLENGE: Build Something! 💪
// ============================================

// ✅ TODO 6: Create a student profile
// Create variables for:
// - studentName (string)
// - studentAge (number)
// - grades (array of numbers)
// - isEnrolled (boolean)
// - studentId (can be string or number)
//
// Then log all values to console

// Your code here:


console.log("\n🎉 Exercise 1 Complete! Move to 02-type-challenges.ts");
