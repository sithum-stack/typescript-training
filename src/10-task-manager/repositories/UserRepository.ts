// ============================================
// User Repository - User-Specific Data Access
// ============================================

import { User, CreateUserInput, UserRole } from "../types";
import { Repository } from "./Repository";

export class UserRepository extends Repository<User> {
  /**
   * Find user by email
   */
  findByEmail(email: string): User | undefined {
    return this.find(user => user.email === email);
  }

  /**
   * Find user by username
   */
  findByUsername(username: string): User | undefined {
    return this.find(user => user.username === username);
  }

  /**
   * Find users by role
   */
  findByRole(role: UserRole): User[] {
    return this.filter(user => user.role === role);
  }

  /**
   * Check if email already exists
   */
  emailExists(email: string): boolean {
    return this.findByEmail(email) !== undefined;
  }

  /**
   * Check if username already exists
   */
  usernameExists(username: string): boolean {
    return this.findByUsername(username) !== undefined;
  }

  /**
   * Create user with timestamp
   */
  createUser(input: CreateUserInput): User {
    return this.create({
      ...input,
      createdAt: new Date()
    } as Omit<User, "id">);
  }
}

// ============================================
// ✅ TODO: Add More User-Specific Methods
// ============================================
// Add these methods:
// - getAdmins(): User[]
// - getActiveUsers(lastNDays: number): User[]  // Based on some activity
// - searchUsers(query: string): User[]  // Search by name or email

// Your code here:
