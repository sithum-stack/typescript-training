// ============================================
// Task Manager - Main Application
// ============================================
// This is where you test everything!

import { UserRepository } from "./repositories/UserRepository";
import { TaskRepository } from "./repositories/TaskRepository";
import { UserRole, TaskStatus, TaskPriority } from "./types";

console.log("🚀 Task Manager Application\n");

// ============================================
// Initialize Repositories
// ============================================

const userRepo = new UserRepository();
const taskRepo = new TaskRepository();

// ============================================
// STEP 1: Create Users
// ============================================

console.log("📝 Creating users...");

const admin = userRepo.createUser({
  username: "admin",
  email: "admin@company.com",
  role: "admin"
});

const manager = userRepo.createUser({
  username: "jane_manager",
  email: "jane@company.com",
  role: "manager"
});

const dev1 = userRepo.createUser({
  username: "john_dev",
  email: "john@company.com",
  role: "developer"
});

const dev2 = userRepo.createUser({
  username: "alice_dev",
  email: "alice@company.com",
  role: "developer"
});

console.log("✅ Created users:", userRepo.count());
console.log("Users:", userRepo.getAll().map(u => `${u.username} (${u.role})`).join(", "));

// ============================================
// ✅ TODO 1: Test User Operations
// ============================================
// - Find user by email
// - Find all developers
// - Try to create user with duplicate email (should handle gracefully)
// - Update a user's role
// - Search for users

// Your code here:


// ============================================
// STEP 2: Create Tasks
// ============================================

console.log("\n📋 Creating tasks...");

const task1 = taskRepo.createTask({
  title: "Setup project repository",
  description: "Initialize Git repository and setup CI/CD",
  status: "done",
  priority: "high",
  assignedTo: dev1.id,
  projectId: 1,
  createdBy: manager.id,
  dueDate: new Date("2024-01-15")
});

const task2 = taskRepo.createTask({
  title: "Design database schema",
  description: "Create ER diagram and define tables",
  status: "in-progress",
  priority: "high",
  assignedTo: dev1.id,
  projectId: 1,
  createdBy: manager.id,
  dueDate: new Date("2024-01-20")
});

const task3 = taskRepo.createTask({
  title: "Implement user authentication",
  description: "JWT-based authentication system",
  status: "todo",
  priority: "urgent",
  assignedTo: dev2.id,
  projectId: 1,
  createdBy: manager.id,
  dueDate: new Date("2024-01-25")
});

const task4 = taskRepo.createTask({
  title: "Write API documentation",
  description: "Document all REST API endpoints",
  status: "todo",
  priority: "medium",
  assignedTo: null,
  projectId: 1,
  createdBy: manager.id
});

const task5 = taskRepo.createTask({
  title: "Code review",
  description: "Review authentication implementation",
  status: "todo",
  priority: "low",
  assignedTo: null,
  projectId: 1,
  createdBy: manager.id
});

console.log("✅ Created tasks:", taskRepo.count());

// ============================================
// ✅ TODO 2: Test Task Queries
// ============================================
// - Find all tasks assigned to dev1
// - Find all high priority tasks
// - Find unassigned tasks
// - Find tasks with status "in-progress"
// - Update a task status to "done"

// Your code here:


// ============================================
// STEP 3: Task Assignment & Updates
// ============================================

console.log("\n🔄 Managing tasks...");

// Assign unassigned task
const unassignedTasks = taskRepo.findUnassigned();
console.log(`Found ${unassignedTasks.length} unassigned tasks`);

if (unassignedTasks.length > 0) {
  taskRepo.updateTask(unassignedTasks[0].id, {
    assignedTo: dev2.id
  });
  console.log(`✅ Assigned task "${unassignedTasks[0].title}" to ${dev2.username}`);
}

// ============================================
// ✅ TODO 3: Task Management
// ============================================
// - Move task from "todo" to "in-progress"
// - Complete a task (change to "done")
// - Reassign a task to different user
// - Change task priority
// - Find overdue tasks

// Your code here:


// ============================================
// STEP 4: Reporting & Analytics
// ============================================

console.log("\n📊 Task Statistics:");

const allTasks = taskRepo.getAll();
const tasksByStatus = {
  todo: taskRepo.findByStatus("todo").length,
  inProgress: taskRepo.findByStatus("in-progress").length,
  review: taskRepo.findByStatus("review").length,
  done: taskRepo.findByStatus("done").length
};

console.log("By Status:", tasksByStatus);

const tasksByPriority = {
  urgent: taskRepo.findByPriority("urgent").length,
  high: taskRepo.findByPriority("high").length,
  medium: taskRepo.findByPriority("medium").length,
  low: taskRepo.findByPriority("low").length
};

console.log("By Priority:", tasksByPriority);

// User workload
console.log("\n👥 User Workload:");
userRepo.getAll().forEach(user => {
  const userTasks = taskRepo.findByAssignee(user.id);
  console.log(`${user.username}: ${userTasks.length} tasks`);
});

// ============================================
// ✅ TODO 4: Advanced Reporting
// ============================================
// Create these reports:
// - Tasks per user with breakdown by status
// - Overdue tasks report
// - High priority tasks not yet started
// - Completed tasks in last 7 days
// - Average tasks per developer

// Your code here:


// ============================================
// STEP 5: Advanced Operations
// ============================================

console.log("\n🔍 Advanced Queries:");

// Find tasks due soon (within 7 days)
const now = new Date();
const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
const dueSoon = taskRepo.filter(task => 
  task.dueDate !== undefined && 
  task.dueDate > now && 
  task.dueDate <= nextWeek &&
  task.status !== "done"
);

console.log(`Tasks due within 7 days: ${dueSoon.length}`);
dueSoon.forEach(task => {
  console.log(`  - ${task.title} (Due: ${task.dueDate?.toLocaleDateString()})`);
});

// ============================================
// ✅ TODO 5: Implement Your Features
// ============================================
// Add these features:
//
// 1. Task Dependencies
//    - Add blockedBy field to tasks
//    - Find tasks that are blocked
//    - Find tasks ready to start (no blockers)
//
// 2. Task Comments/History
//    - Add comment system
//    - Track status changes
//    - Show task timeline
//
// 3. Team Management
//    - Create Project entity
//    - Assign teams to projects
//    - Project statistics
//
// 4. Notifications
//    - Notify when task assigned
//    - Notify when task due date approaching
//    - Notify when task status changes
//
// 5. Filters & Search
//    - Combined filters (status + priority + assignee)
//    - Full-text search in tasks
//    - Sort tasks by different criteria

// Your implementation here:


// ============================================
// ✅ TODO 6: Error Handling & Validation
// ============================================
// Add proper error handling:
// - Validate user input
// - Handle not found cases
// - Prevent invalid state transitions
// - Add custom error types

// Your code here:


// ============================================
// STEP 6: Cleanup & Summary
// ============================================

console.log("\n📈 Final Summary:");
console.log("================");
console.log(`Total Users: ${userRepo.count()}`);
console.log(`Total Tasks: ${taskRepo.count()}`);
console.log(`Completed: ${taskRepo.findByStatus("done").length}`);
console.log(`In Progress: ${taskRepo.findByStatus("in-progress").length}`);
console.log(`Todo: ${taskRepo.findByStatus("todo").length}`);
console.log(`Unassigned: ${taskRepo.findUnassigned().length}`);

// ============================================
// BONUS CHALLENGES 🚀
// ============================================

// ✅ TODO 7: Implement these bonus features
//
// 1. Export/Import
//    - Export all data to JSON
//    - Import data from JSON
//    - Backup and restore functionality
//
// 2. Time Tracking
//    - Add estimated hours to tasks
//    - Track actual hours spent
//    - Calculate completion percentage
//
// 3. Labels & Tags
//    - Add tags to tasks
//    - Filter by tags
//    - Popular tags report
//
// 4. Recurring Tasks
//    - Create recurring tasks
//    - Auto-create next occurrence
//    - Manage recurring task series
//
// 5. Dashboard
//    - Create summary dashboard
//    - Show key metrics
//    - Trend analysis

// Your bonus implementations here:


console.log("\n🎉 Task Manager application complete!");
console.log("\n✅ Great job completing the TypeScript training!");
console.log("You've mastered:");
console.log("  - Types & Interfaces");
console.log("  - Classes & OOP");
console.log("  - Generics");
console.log("  - Utility Types");
console.log("  - Repository Pattern");
console.log("  - Type-Safe Code");
console.log("\nYou're ready for production TypeScript development! 🚀");
