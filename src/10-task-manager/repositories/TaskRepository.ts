// ============================================
// Task Repository - Task-Specific Data Access
// ============================================

import { Task, CreateTaskInput, TaskStatus, TaskPriority } from "../types";
import { Repository } from "./Repository";

export class TaskRepository extends Repository<Task> {
  /**
   * Find tasks by status
   */
  findByStatus(status: TaskStatus): Task[] {
    return this.filter(task => task.status === status);
  }

  /**
   * Find tasks by priority
   */
  findByPriority(priority: TaskPriority): Task[] {
    return this.filter(task => task.priority === priority);
  }

  /**
   * Find tasks assigned to a user
   */
  findByAssignee(userId: number): Task[] {
    return this.filter(task => task.assignedTo === userId);
  }

  /**
   * Find tasks in a project
   */
  findByProject(projectId: number): Task[] {
    return this.filter(task => task.projectId === projectId);
  }

  /**
   * Find unassigned tasks
   */
  findUnassigned(): Task[] {
    return this.filter(task => task.assignedTo === null);
  }

  /**
   * Find overdue tasks
   */
  findOverdue(): Task[] {
    const now = new Date();
    return this.filter(
      task => task.dueDate !== undefined && task.dueDate < now && task.status !== "done"
    );
  }

  /**
   * Create task with timestamps
   */
  createTask(input: CreateTaskInput): Task {
    const now = new Date();
    return this.create({
      ...input,
      createdAt: now,
      updatedAt: now
    } as Omit<Task, "id">);
  }

  /**
   * Update task and set updatedAt
   */
  updateTask(id: number, updates: Partial<Task>): Task | undefined {
    return this.update(id, {
      ...updates,
      updatedAt: new Date()
    });
  }
}

// ============================================
// ✅ TODO: Add More Task-Specific Methods
// ============================================
// Add these methods:
// - findByCreator(userId: number): Task[]
// - findHighPriority(): Task[]  // urgent and high priority
// - findDueSoon(days: number): Task[]  // Due within N days
// - getTaskStats(projectId: number): { total, completed, inProgress, todo }
// - searchTasks(query: string): Task[]  // Search in title and description

// Your code here:
