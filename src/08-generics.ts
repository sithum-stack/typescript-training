// ============================================
// 08: GENERICS - Write Reusable, Type-Safe Code
// ============================================

export {};

console.log("🔧 Exercise 8: Generics\n");

// ============================================
// PART 1: Basic Generic Functions
// ============================================

// Without generics (loses type information)
function identityBad(value: any): any {
  return value;
}

const result1 = identityBad("hello");
const result2 = identityBad(42);
// No type safety! Could call result1.toFixed() by mistake

// With generics (preserves type information)
function identity<T>(value: T): T {
  return value;
}

const str = identity("hello");    // TypeScript knows this is string
const num = identity(42);         // TypeScript knows this is number
// num.toFixed() ✅ Works!
// str.toFixed() ❌ Error caught at compile time!

console.log("Identity:", str, num);

// ✅ TODO 1: Create generic functions
// Create these generic functions:
// - wrapInArray<T>(value: T): T[]
// - getFirstElement<T>(arr: T[]): T | undefined
// - getLastElement<T>(arr: T[]): T | undefined
// Test with different types

// Your code here:


// ============================================
// PART 2: Generic with Multiple Type Parameters
// ============================================

function pair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}

const pair1 = pair("hello", 42);       // [string, number]
const pair2 = pair(true, "world");     // [boolean, string]

console.log("\nPairs:", pair1, pair2);

function swap<T, U>(tuple: [T, U]): [U, T] {
  return [tuple[1], tuple[0]];
}

const swapped = swap(pair1);  // [number, string]
console.log("Swapped:", swapped);

// ✅ TODO 2: Multiple type parameters
// Create these functions:
// - merge<T, U>(obj1: T, obj2: U): T & U
// - zipArrays<T, U>(arr1: T[], arr2: U[]): [T, U][]
// Test with different types

// Your code here:


// ============================================
// PART 3: Generic Constraints
// ============================================

// Constraint: T must have a length property
function getLength<T extends { length: number }>(value: T): number {
  return value.length;
}

console.log("\nLength of string:", getLength("hello"));
console.log("Length of array:", getLength([1, 2, 3]));
// getLength(123); // ❌ Error: number has no length

// Constraint: T must have an id property
interface HasId {
  id: number;
}

function printId<T extends HasId>(obj: T): void {
  console.log("ID:", obj.id);
}

printId({ id: 1, name: "John" });  // ✅ Has id
// printId({ name: "Jane" });       // ❌ No id

// ✅ TODO 3: Generic constraints
// Create these functions:
// - findById<T extends HasId>(items: T[], id: number): T | undefined
// - sortByProperty<T, K extends keyof T>(items: T[], key: K): T[]
// Test with objects that have id

// Your code here:


// ============================================
// PART 4: Generic Classes
// ============================================

class Box<T> {
  private content: T;

  constructor(content: T) {
    this.content = content;
  }

  getContent(): T {
    return this.content;
  }

  setContent(content: T): void {
    this.content = content;
  }
}

const stringBox = new Box("hello");
const numberBox = new Box(42);

console.log("\nBoxes:", stringBox.getContent(), numberBox.getContent());

// ✅ TODO 4: Generic class
// Create a generic class 'Pair<T, U>':
// - private first: T
// - private second: U
// - constructor(first: T, second: U)
// - getFirst(): T
// - getSecond(): U
// - swap(): Pair<U, T>
// Test with different type combinations

// Your code here:


// ============================================
// PART 5: Generic Repository Pattern
// ============================================

interface Entity {
  id: number;
}

class Repository<T extends Entity> {
  private items: T[] = [];
  private nextId: number = 1;

  add(item: Omit<T, "id">): T {
    const newItem = { ...item, id: this.nextId++ } as T;
    this.items.push(newItem);
    return newItem;
  }

  getAll(): T[] {
    return [...this.items];
  }

  getById(id: number): T | undefined {
    return this.items.find(item => item.id === id);
  }

  update(id: number, updates: Partial<T>): T | undefined {
    const item = this.getById(id);
    if (item) {
      Object.assign(item, updates);
    }
    return item;
  }

  delete(id: number): boolean {
    const index = this.items.findIndex(item => item.id === id);
    if (index !== -1) {
      this.items.splice(index, 1);
      return true;
    }
    return false;
  }
}

interface User extends Entity {
  name: string;
  email: string;
}

const userRepo = new Repository<User>();
const user1 = userRepo.add({ name: "Alice", email: "alice@example.com" });
const user2 = userRepo.add({ name: "Bob", email: "bob@example.com" });

console.log("\nUsers:", userRepo.getAll());

// ✅ TODO 5: Use the Repository pattern
// Create interfaces:
// - Product extends Entity (name: string, price: number, stock: number)
// - Order extends Entity (userId: number, productIds: number[], total: number)
//
// Create repositories for both and perform CRUD operations

// Your code here:


// ============================================
// PART 6: Generic Interfaces
// ============================================

interface Result<T, E = Error> {
  success: boolean;
  data?: T;
  error?: E;
}

function success<T>(data: T): Result<T> {
  return { success: true, data };
}

function failure<E = Error>(error: E): Result<never, E> {
  return { success: false, error };
}

const goodResult = success({ id: 1, name: "John" });
const badResult = failure(new Error("Something went wrong"));

console.log("\nResults:", goodResult, badResult);

// ✅ TODO 6: Generic interfaces
// Create interface Response<T>:
// - status: number
// - message: string
// - data?: T
// - timestamp: Date
//
// Create helper functions:
// - okResponse<T>(data: T): Response<T>
// - errorResponse(message: string, status: number): Response<never>
// Test with different data types

// Your code here:


// ============================================
// PART 7: Generic Type Aliases
// ============================================

type Nullable<T> = T | null;
type Optional<T> = T | undefined;
type Maybe<T> = T | null | undefined;

const name: Nullable<string> = "John";
const age: Optional<number> = undefined;
const email: Maybe<string> = null;

type Dictionary<T> = {
  [key: string]: T;
};

const scores: Dictionary<number> = {
  alice: 95,
  bob: 87,
  charlie: 92
};

console.log("\nScores:", scores);

// ✅ TODO 7: Generic type aliases
// Create these type aliases:
// - Result<T, E = Error> = { ok: true, value: T } | { ok: false, error: E }
// - Callback<T> = (value: T) => void
// - Predicate<T> = (value: T) => boolean
// - Mapper<T, U> = (value: T) => U
// Use them in functions

// Your code here:


// ============================================
// PART 8: Conditional Types with Generics
// ============================================

type IsArray<T> = T extends any[] ? true : false;

type Test1 = IsArray<string[]>;   // true
type Test2 = IsArray<number>;     // false

type Flatten<T> = T extends Array<infer U> ? U : T;

type FlatString = Flatten<string[]>;  // string
type FlatNumber = Flatten<number>;    // number

console.log("\nConditional types work!");

// ✅ TODO 8: Conditional types
// Create these conditional types:
// - Unwrap<T> = T extends Promise<infer U> ? U : T
// - ElementType<T> = T extends (infer U)[] ? U : never
// - ReturnTypeOf<T> = T extends (...args: any[]) => infer R ? R : never
// Test with various types

// Your code here:


// ============================================
// PART 9: Generic Constraints with keyof
// ============================================

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const person = { name: "Alice", age: 30, email: "alice@example.com" };

const name2 = getProperty(person, "name");   // Type: string
const age2 = getProperty(person, "age");     // Type: number
// const bad = getProperty(person, "salary"); // ❌ Error: 'salary' not in person

console.log("\nProperties:", name2, age2);

// ✅ TODO 9: keyof constraints
// Create these functions:
// - pick<T, K extends keyof T>(obj: T, keys: K[]): Pick<T, K>
// - omit<T, K extends keyof T>(obj: T, keys: K[]): Omit<T, K>
// - updateProperty<T, K extends keyof T>(obj: T, key: K, value: T[K]): T
// Test with objects

// Your code here:


// ============================================
// PART 10: Generic Array Methods
// ============================================

function map<T, U>(arr: T[], fn: (item: T) => U): U[] {
  return arr.map(fn);
}

function filter<T>(arr: T[], predicate: (item: T) => boolean): T[] {
  return arr.filter(predicate);
}

function reduce<T, U>(arr: T[], fn: (acc: U, item: T) => U, initial: U): U {
  return arr.reduce(fn, initial);
}

const numbers = [1, 2, 3, 4, 5];
const doubled = map(numbers, n => n * 2);
const evens = filter(numbers, n => n % 2 === 0);
const sum = reduce(numbers, (acc, n) => acc + n, 0);

console.log("\nArray ops:", doubled, evens, sum);

// ✅ TODO 10: Generic array utilities
// Create these functions:
// - unique<T>(arr: T[]): T[]
// - groupBy<T, K extends string | number>(arr: T[], keyFn: (item: T) => K): Record<K, T[]>
// - partition<T>(arr: T[], predicate: (item: T) => boolean): [T[], T[]]
// - chunk<T>(arr: T[], size: number): T[][]
// Test with various arrays

// Your code here:


// ============================================
// CHALLENGE: Build a Data Store 💪
// ============================================

// ✅ TODO 11: Complete Generic Data Store
// Build a type-safe data store:
//
// 1. Create interface Identifiable { id: string | number }
//
// 2. Create class DataStore<T extends Identifiable>:
//    - private data: Map<T['id'], T>
//    - set(item: T): void
//    - get(id: T['id']): T | undefined
//    - has(id: T['id']): boolean
//    - delete(id: T['id']): boolean
//    - getAll(): T[]
//    - filter(predicate: (item: T) => boolean): T[]
//    - map<U>(fn: (item: T) => U): U[]
//    - find(predicate: (item: T) => boolean): T | undefined
//
// 3. Create interfaces:
//    - User extends Identifiable (name, email, role)
//    - Post extends Identifiable (title, content, authorId, createdAt)
//
// 4. Create stores for both and test all operations:
//    - Add multiple items
//    - Query by id
//    - Filter and map
//    - Delete items

// Your code here:


// ============================================
// BONUS CHALLENGE: Advanced Generics 🚀
// ============================================

// ✅ TODO 12: Advanced patterns
// Create a generic Cache system:
//
// 1. interface CacheEntry<T> {
//      value: T;
//      expiry: Date;
//    }
//
// 2. class Cache<T> {
//      private store: Map<string, CacheEntry<T>>
//      set(key: string, value: T, ttlSeconds: number): void
//      get(key: string): T | undefined  // Returns undefined if expired
//      has(key: string): boolean
//      delete(key: string): void
//      clear(): void
//      cleanup(): void  // Remove expired entries
//    }
//
// 3. Test with different types of data

// Your code here:


// ============================================
// SELF-CHECK: Answer These Questions
// ============================================

/*
1. Why use generics instead of 'any'?
   Your answer:

2. What are generic constraints and when do you use them?
   Your answer:

3. How does the Repository pattern benefit from generics?
   Your answer:

4. What's the purpose of 'keyof' in generic constraints?
   Your answer:

5. When should you use conditional types?
   Your answer:
*/

console.log("\n🎉 Exercise 8 Complete! Move to 09-utility-types.ts");
