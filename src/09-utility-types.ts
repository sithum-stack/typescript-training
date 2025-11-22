// ============================================
// 09: UTILITY TYPES - TypeScript's Power Tools
// ============================================

export {};

console.log("🛠️ Exercise 9: Utility Types\n");

// ============================================
// PART 1: Partial<T> - Make All Properties Optional
// ============================================

interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

// Without Partial
function updateUserBad(user: User, updates: User): User {
  return { ...user, ...updates };
  // Must provide ALL properties even if only changing one!
}

// With Partial - only provide properties you want to update
function updateUser(user: User, updates: Partial<User>): User {
  return { ...user, ...updates };
}

const user: User = { id: 1, name: "Alice", email: "alice@example.com", age: 30 };
const updated = updateUser(user, { age: 31 });  // Only update age!

console.log("Updated user:", updated);

// ✅ TODO 1: Use Partial
// Create interface Product { id: number; name: string; price: number; stock: number }
// Create function updateProduct(product: Product, updates: Partial<Product>): Product
// Test by updating only some properties

// Your code here:


// ============================================
// PART 2: Required<T> - Make All Properties Required
// ============================================

interface Config {
  apiUrl?: string;
  timeout?: number;
  retries?: number;
}

// Make all properties required
type RequiredConfig = Required<Config>;

const config: RequiredConfig = {
  apiUrl: "https://api.example.com",
  timeout: 5000,
  retries: 3
  // All fields are now mandatory!
};

console.log("\nConfig:", config);

// ✅ TODO 2: Use Required
// Create interface OptionalSettings { theme?: string; lang?: string; notifications?: boolean }
// Create function validateSettings(settings: Required<OptionalSettings>): boolean
// All properties must be provided

// Your code here:


// ============================================
// PART 3: Readonly<T> - Make All Properties Readonly
// ============================================

interface Point {
  x: number;
  y: number;
}

const point: Readonly<Point> = { x: 10, y: 20 };
// point.x = 30;  // ❌ Error: readonly

function movePoint(point: Point, dx: number, dy: number): Readonly<Point> {
  return { x: point.x + dx, y: point.y + dy };
  // Return is readonly - can't be modified
}

const moved = movePoint(point, 5, 5);
console.log("\nMoved point:", moved);

// ✅ TODO 3: Use Readonly
// Create interface AppState { user: User; isLoggedIn: boolean; theme: string }
// Create function getAppState(): Readonly<AppState>
// Return a readonly state that can't be mutated

// Your code here:


// ============================================
// PART 4: Pick<T, K> - Select Specific Properties
// ============================================

interface Employee {
  id: number;
  name: string;
  email: string;
  salary: number;
  department: string;
  startDate: Date;
}

// Only pick name and email for preview
type EmployeePreview = Pick<Employee, "id" | "name" | "email">;

function getEmployeePreview(employee: Employee): EmployeePreview {
  return {
    id: employee.id,
    name: employee.name,
    email: employee.email
  };
}

const emp: Employee = {
  id: 1,
  name: "John",
  email: "john@company.com",
  salary: 75000,
  department: "Engineering",
  startDate: new Date()
};

const preview = getEmployeePreview(emp);
console.log("\nEmployee preview:", preview);

// ✅ TODO 4: Use Pick
// Using the User interface from above, create:
// - type UserCredentials = Pick<User, "email">
// - type UserProfile = Pick<User, "name" | "age">
// - function login(credentials: UserCredentials): boolean
// - function displayProfile(profile: UserProfile): void

// Your code here:


// ============================================
// PART 5: Omit<T, K> - Exclude Specific Properties
// ============================================

// Omit sensitive information
type PublicEmployee = Omit<Employee, "salary" | "startDate">;

function getPublicInfo(employee: Employee): PublicEmployee {
  const { salary, startDate, ...publicInfo } = employee;
  return publicInfo;
}

const publicInfo = getPublicInfo(emp);
console.log("\nPublic info:", publicInfo);

// ✅ TODO 5: Use Omit
// Create interface Post { id: number; title: string; content: string; authorId: number; createdAt: Date }
// Create type CreatePostInput = Omit<Post, "id" | "createdAt">
// Create function createPost(input: CreatePostInput): Post

// Your code here:


// ============================================
// PART 6: Record<K, T> - Create Object Type with Specific Keys
// ============================================

type Role = "admin" | "user" | "guest";

const permissions: Record<Role, string[]> = {
  admin: ["read", "write", "delete", "manage"],
  user: ["read", "write"],
  guest: ["read"]
};

console.log("\nPermissions:", permissions);

// Record with number keys
type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6;
const weekSchedule: Record<DayOfWeek, string> = {
  0: "Sunday - Rest",
  1: "Monday - Meeting",
  2: "Tuesday - Coding",
  3: "Wednesday - Review",
  4: "Thursday - Testing",
  5: "Friday - Deploy",
  6: "Saturday - Rest"
};

// ✅ TODO 6: Use Record
// Create type Status = "pending" | "approved" | "rejected"
// Create statusColors: Record<Status, string> (color for each status)
// Create statusMessages: Record<Status, string> (message for each status)
// Create function getStatusInfo(status: Status): { color: string; message: string }

// Your code here:


// ============================================
// PART 7: Exclude<T, U> - Remove Types from Union
// ============================================

type AllRoles = "admin" | "user" | "guest" | "moderator";
type NonAdminRoles = Exclude<AllRoles, "admin">;
// Result: "user" | "guest" | "moderator"

type Primitive = string | number | boolean | null | undefined;
type NonNullPrimitive = Exclude<Primitive, null | undefined>;
// Result: string | number | boolean

const role: NonAdminRoles = "user";  // ✅ OK
// const badRole: NonAdminRoles = "admin";  // ❌ Error

console.log("\nRole:", role);

// ✅ TODO 7: Use Exclude
// type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH"
// type ReadOnlyMethod = Exclude<HttpMethod, "POST" | "PUT" | "DELETE" | "PATCH">
// Create function isReadOnly(method: HttpMethod): method is ReadOnlyMethod

// Your code here:


// ============================================
// PART 8: Extract<T, U> - Keep Only Specific Types from Union
// ============================================

type AllStatuses = "pending" | "active" | "inactive" | "deleted";
type ActiveStatuses = Extract<AllStatuses, "pending" | "active">;
// Result: "pending" | "active"

type MixedUnion = string | number | boolean | Date;
type OnlyPrimitives = Extract<MixedUnion, string | number | boolean>;
// Result: string | number | boolean

const status: ActiveStatuses = "active";
console.log("\nStatus:", status);

// ✅ TODO 8: Use Extract
// type FileType = "image/png" | "image/jpeg" | "video/mp4" | "text/plain" | "application/pdf"
// type ImageType = Extract<FileType, `image/${string}`>
// type DocumentType = Extract<FileType, "text/plain" | "application/pdf">
// Create function processImage(type: ImageType): void
// Create function processDocument(type: DocumentType): void

// Your code here:


// ============================================
// PART 9: NonNullable<T> - Remove null and undefined
// ============================================

type MaybeString = string | null | undefined;
type DefiniteString = NonNullable<MaybeString>;
// Result: string

function processValue(value: MaybeString): void {
  if (value) {  // Type guard
    const definite: DefiniteString = value;
    console.log("Processing:", definite);
  }
}

processValue("hello");
processValue(null);
processValue(undefined);

// ✅ TODO 9: Use NonNullable
// Create type MaybeUser = User | null | undefined
// Create function ensureUser(user: MaybeUser): NonNullable<MaybeUser>
// Should throw error if user is null or undefined

// Your code here:


// ============================================
// PART 10: ReturnType<T> - Get Function's Return Type
// ============================================

function getUser() {
  return { id: 1, name: "Alice", email: "alice@example.com" };
}

function getUsers() {
  return [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" }
  ];
}

type UserType = ReturnType<typeof getUser>;
// Result: { id: number; name: string; email: string; }

type UsersType = ReturnType<typeof getUsers>;
// Result: { id: number; name: string; }[]

console.log("\nReturnType works!");

// ✅ TODO 10: Use ReturnType
// Create functions:
// - createProduct(name: string, price: number)
// - fetchProducts()
// Extract their return types using ReturnType
// Use these types in other functions

// Your code here:


// ============================================
// PART 11: Parameters<T> - Get Function's Parameter Types
// ============================================

function createEmployee(name: string, age: number, dept: string) {
  return { name, age, department: dept };
}

type CreateEmployeeParams = Parameters<typeof createEmployee>;
// Result: [string, number, string]

function callCreateEmployee(...args: CreateEmployeeParams) {
  return createEmployee(...args);
}

console.log("\nParameters:", callCreateEmployee("John", 30, "Engineering"));

// ✅ TODO 11: Use Parameters
// Create function updateProduct(id: number, name: string, price: number, stock: number)
// Extract parameter types using Parameters
// Create wrapper function that logs then calls updateProduct

// Your code here:


// ============================================
// PART 12: Combining Utility Types
// ============================================

interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  createdBy: number;
  createdAt: Date;
}

// Create task without id and createdAt
type CreateTaskInput = Omit<Task, "id" | "createdAt">;

// Update allows partial updates, but not id
type UpdateTaskInput = Partial<Omit<Task, "id">>;

// Public task info (no internal fields)
type PublicTask = Pick<Task, "id" | "title" | "description" | "completed">;

// Readonly task (can't modify)
type ReadonlyTask = Readonly<Task>;

function createTask(input: CreateTaskInput): Task {
  return {
    ...input,
    id: Math.random(),
    createdAt: new Date()
  };
}

function updateTask(id: number, updates: UpdateTaskInput): Task {
  // Update logic
  return {} as Task;
}

console.log("\nCombined utility types work!");

// ✅ TODO 12: Combine utility types
// Using Employee interface, create:
// - CreateEmployeeInput = Omit<Employee, "id" | "startDate">
// - UpdateEmployeeInput = Partial<Omit<Employee, "id">>
// - PublicEmployeeInfo = Readonly<Pick<Employee, "name" | "department">>
// - SecureEmployee = Required<Omit<Employee, "email">>
// Create functions for each type

// Your code here:


// ============================================
// CHALLENGE: Build a Type-Safe API 💪
// ============================================

// ✅ TODO 13: Complete API Type System
// Build a complete API type system:
//
// 1. Define base interfaces:
//    interface Article {
//      id: number;
//      title: string;
//      content: string;
//      authorId: number;
//      tags: string[];
//      publishedAt: Date;
//      status: "draft" | "published" | "archived";
//    }
//
// 2. Create derived types:
//    - CreateArticleDTO = Omit<Article, "id" | "publishedAt">
//    - UpdateArticleDTO = Partial<Omit<Article, "id" | "authorId">>
//    - ArticlePreview = Pick<Article, "id" | "title" | "authorId" | "status">
//    - PublishedArticle = Required<Article> & { status: "published" }
//
// 3. Create API response types:
//    interface ApiResponse<T> { success: boolean; data?: T; error?: string }
//    type ArticleResponse = ApiResponse<Article>
//    type ArticlesResponse = ApiResponse<Article[]>
//
// 4. Implement functions:
//    - createArticle(dto: CreateArticleDTO): Article
//    - updateArticle(id: number, dto: UpdateArticleDTO): Article
//    - getArticle(id: number): ArticleResponse
//    - listArticles(status?: Article["status"]): ArticlesResponse
//    - publishArticle(id: number): PublishedArticle
//
// 5. Test all functions with various scenarios

// Your code here:


// ============================================
// BONUS CHALLENGE: Advanced Mapped Types 🚀
// ============================================

// ✅ TODO 14: Create custom utility types
// Create these advanced utility types:
//
// 1. Nullable<T> = { [K in keyof T]: T[K] | null }
// 2. Optional<T> = { [K in keyof T]?: T[K] }
// 3. Mutable<T> = { -readonly [K in keyof T]: T[K] }
// 4. DeepReadonly<T> = { readonly [K in keyof T]: DeepReadonly<T[K]> }
// 5. PickByType<T, U> = Pick properties of T that are assignable to U
//
// Test each with complex types

// Your code here:


// ============================================
// SELF-CHECK: Answer These Questions
// ============================================

/*
1. When would you use Partial vs Pick?
   Your answer:

2. What's the difference between Exclude and Omit?
   Your answer:

3. How does Record help in creating object types?
   Your answer:

4. When should you use NonNullable?
   Your answer:

5. How can combining utility types improve type safety?
   Your answer:
*/

console.log("\n🎉 Exercise 9 Complete! Ready for the final project!");
