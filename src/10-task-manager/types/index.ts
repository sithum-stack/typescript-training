// ============================================
// Task Manager - Type Definitions
// ============================================

// ============================================
// USER TYPES
// ============================================

export type UserRole = "admin" | "manager" | "developer" | "viewer";

export interface User {
  id: number;
  username: string;
  email: string;
  role: UserRole;
  createdAt: Date;
}

export type CreateUserInput = Omit<User, "id" | "createdAt">;
export type UpdateUserInput = Partial<Omit<User, "id">>;
export type UserCredentials = Pick<User, "email"> & { password: string };

// ============================================
// TASK TYPES
// ============================================

export type TaskStatus = "todo" | "in-progress" | "review" | "done";
export type TaskPriority = "low" | "medium" | "high" | "urgent";

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignedTo: number | null;
  projectId: number;
  createdBy: number;
  createdAt: Date;
  updatedAt: Date;
  dueDate?: Date;
}

export type CreateTaskInput = Omit<Task, "id" | "createdAt" | "updatedAt">;
export type UpdateTaskInput = Partial<Omit<Task, "id" | "createdBy" | "createdAt">>;
export type TaskSummary = Pick<Task, "id" | "title" | "status" | "priority">;

// ============================================
// PROJECT TYPES
// ============================================

export type ProjectStatus = "active" | "on-hold" | "completed" | "archived";

export interface Project {
  id: number;
  name: string;
  description: string;
  status: ProjectStatus;
  ownerId: number;
  teamMembers: number[];
  createdAt: Date;
  deadline?: Date;
}

export type CreateProjectInput = Omit<Project, "id" | "createdAt">;
export type UpdateProjectInput = Partial<Omit<Project, "id" | "ownerId">>;
export type ProjectSummary = Pick<Project, "id" | "name" | "status"> & {
  taskCount: number;
  completedTasks: number;
};

// ============================================
// COMMON TYPES
// ============================================

export interface Entity {
  id: number;
}

export interface Timestamped {
  createdAt: Date;
  updatedAt?: Date;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: Date;
}

export type FilterOptions<T> = Partial<T>;
export type SortOrder = "asc" | "desc";

// ============================================
// ✅ TODO: Add Your Custom Types
// ============================================
// Add any additional types you think would be useful:
// - Comment type for tasks
// - Notification type
// - Activity log type
// - etc.

// Your custom types here:
