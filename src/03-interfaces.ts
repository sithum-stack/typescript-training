// ============================================
// 03: INTERFACES - Building Blocks of TypeScript
// ============================================

export {};

console.log("🏗️ Exercise 3: Interfaces\n");

// ============================================
// PART 1: Basic Interface
// ============================================

interface Person {
  id: number;
  name: string;
  age: number;
  email: string;
  greet(): string;
}

const john: Person = {
  id: 1,
  name: "John Doe",
  age: 30,
  email: "john@example.com",
  greet() {
    return `Hello, I'm ${this.name}`;
  }
};

console.log("Person:", john);

// ✅ TODO 1: Create your own interface
// Create an interface 'Book' with:
// - id (number)
// - title (string)
// - author (string)
// - pages (number)
// - published (Date)
// Then create a book object

// Your code here:


// ============================================
// PART 2: Optional Properties
// ============================================

interface Product {
  id: number;
  name: string;
  description?: string;  // Optional - can be omitted
  price: number;
  inStock?: boolean;     // Optional
}

const laptop: Product = {
  id: 1,
  name: "MacBook Pro",
  price: 1999,
  description: "Powerful laptop for developers"
};

const mouse: Product = {
  id: 2,
  name: "Wireless Mouse",
  price: 25
  // No description - that's OK!
};

console.log("\nProducts:", laptop, mouse);

// ✅ TODO 2: Use optional properties
// Create an interface 'Profile' with:
// - username (required, string)
// - bio (optional, string)
// - website (optional, string)
// - followers (required, number)
// Create two profile objects - one with all fields, one without optional fields

// Your code here:


// ============================================
// PART 3: Readonly Properties
// ============================================

interface Config {
  readonly apiUrl: string;
  readonly timeout: number;
  retries: number; // Can be changed
}

const config: Config = {
  apiUrl: "https://api.example.com",
  timeout: 5000,
  retries: 3
};

config.retries = 5; // ✅ OK - not readonly
// config.apiUrl = "https://new.url"; // ❌ Error - readonly!

console.log("\nConfig:", config);

// ✅ TODO 3: Create readonly interface
// Create an interface 'DatabaseConfig' with:
// - host (readonly, string)
// - port (readonly, number)
// - database (readonly, string)
// - maxConnections (not readonly, number)
// Create a config object and try to modify both types of properties

// Your code here:


// ============================================
// PART 4: Interface Inheritance
// ============================================

interface BaseEntity {
  id: number;
  createdAt: Date;
  updatedAt: Date;
}

interface User extends BaseEntity {
  username: string;
  email: string;
  role: string;
}

const admin: User = {
  id: 1,
  createdAt: new Date(),
  updatedAt: new Date(),
  username: "admin",
  email: "admin@example.com",
  role: "administrator"
};

console.log("\nAdmin User:", admin);

// ✅ TODO 4: Practice inheritance
// Create interfaces:
// - Animal (name: string, age: number)
// - Dog extends Animal (breed: string, bark(): string)
// - Cat extends Animal (color: string, meow(): string)
// Create one dog and one cat object

// Your code here:


// ============================================
// PART 5: Multiple Inheritance
// ============================================

interface Timestamped {
  createdAt: Date;
  updatedAt: Date;
}

interface Identifiable {
  id: number;
}

interface Post extends Identifiable, Timestamped {
  title: string;
  content: string;
  author: string;
}

const blogPost: Post = {
  id: 1,
  createdAt: new Date(),
  updatedAt: new Date(),
  title: "Learning TypeScript",
  content: "TypeScript is awesome!",
  author: "John Doe"
};

console.log("\nBlog Post:", blogPost);

// ✅ TODO 5: Multiple inheritance
// Create interfaces:
// - Nameable (name: string)
// - Priceable (price: number, currency: string)
// - Stockable (quantity: number, warehouse: string)
// - InventoryItem extends all three above
// Create an inventory item object

// Your code here:


// ============================================
// PART 6: Method Signatures in Interfaces
// ============================================

interface Calculator {
  add(a: number, b: number): number;
  subtract(a: number, b: number): number;
  multiply(a: number, b: number): number;
  divide(a: number, b: number): number;
}

const myCalculator: Calculator = {
  add(a, b) {
    return a + b;
  },
  subtract(a, b) {
    return a - b;
  },
  multiply(a, b) {
    return a * b;
  },
  divide(a, b) {
    if (b === 0) throw new Error("Division by zero");
    return a / b;
  }
};

console.log("\nCalculator:", myCalculator.add(5, 3));

// ✅ TODO 6: Create interface with methods
// Create an interface 'StringUtils' with methods:
// - uppercase(str: string): string
// - lowercase(str: string): string
// - reverse(str: string): string
// - length(str: string): number
// Then implement the interface

// Your code here:


// ============================================
// PART 7: Index Signatures (Dynamic Properties)
// ============================================

interface Dictionary {
  [key: string]: string;
}

const translations: Dictionary = {
  hello: "hola",
  goodbye: "adiós",
  thanks: "gracias"
};

// Add more entries dynamically
translations.welcome = "bienvenido";
translations.yes = "sí";

console.log("\nTranslations:", translations);

// ✅ TODO 7: Use index signatures
// Create an interface 'PhoneBook' with index signature
// Keys are names (string), values are phone numbers (string)
// Add at least 5 contacts

// Your code here:


// ============================================
// PART 8: Extending with New Properties
// ============================================

interface Vehicle {
  brand: string;
  model: string;
  year: number;
}

interface Car extends Vehicle {
  doors: number;
  transmission: "manual" | "automatic";
}

interface Motorcycle extends Vehicle {
  type: "sport" | "cruiser" | "touring";
  hasSidecar: boolean;
}

const myCar: Car = {
  brand: "Toyota",
  model: "Camry",
  year: 2023,
  doors: 4,
  transmission: "automatic"
};

const myBike: Motorcycle = {
  brand: "Harley-Davidson",
  model: "Street 750",
  year: 2022,
  type: "cruiser",
  hasSidecar: false
};

console.log("\nVehicles:", myCar, myBike);

// ✅ TODO 8: Extend with variations
// Create interfaces:
// - Media (title: string, creator: string, releaseYear: number)
// - Movie extends Media (duration: number, genre: string)
// - Book extends Media (pages: number, publisher: string)
// - Song extends Media (duration: number, album: string)
// Create one object of each type

// Your code here:


// ============================================
// CHALLENGE: Build a User Management System 💪
// ============================================

// ✅ TODO 9: Complete User System
// Create these interfaces:
//
// 1. Address
//    - street: string
//    - city: string
//    - country: string
//    - zipCode: string
//
// 2. Contact
//    - email: string
//    - phone?: string
//    - address?: Address
//
// 3. UserProfile extends Contact and Timestamped
//    - id: number
//    - firstName: string
//    - lastName: string
//    - age: number
//    - isActive: boolean
//    - fullName(): string  // method that returns firstName + lastName
//
// 4. Create at least 2 user profile objects
// 5. Create a function: printUserInfo(user: UserProfile): void

// Your code here:


// ============================================
// SELF-CHECK: Answer These Questions
// ============================================

/*
1. When do you use interfaces vs types?
   Your answer:

2. What's the benefit of readonly properties?
   Your answer:

3. How does interface inheritance help you?
   Your answer:

4. When would you use optional properties?
   Your answer:

5. What are index signatures useful for?
   Your answer:
*/

console.log("\n🎉 Exercise 3 Complete! Move to 04-advanced-types.ts");
