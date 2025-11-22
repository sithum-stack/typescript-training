// ============================================
// Generic Repository - Base Data Access
// ============================================

import { Entity } from "../types";

export class Repository<T extends Entity> {
  protected items: Map<number, T> = new Map();
  protected nextId: number = 1;

  /**
   * Add a new item to the repository
   */
  create(item: Omit<T, "id">): T {
    const newItem = { ...item, id: this.nextId++ } as T;
    this.items.set(newItem.id, newItem);
    return newItem;
  }

  /**
   * Get all items
   */
  getAll(): T[] {
    return Array.from(this.items.values());
  }

  /**
   * Find item by ID
   */
  findById(id: number): T | undefined {
    return this.items.get(id);
  }

  /**
   * Update an existing item
   */
  update(id: number, updates: Partial<T>): T | undefined {
    const item = this.findById(id);
    if (item) {
      const updated = { ...item, ...updates };
      this.items.set(id, updated);
      return updated;
    }
    return undefined;
  }

  /**
   * Delete an item
   */
  delete(id: number): boolean {
    return this.items.delete(id);
  }

  /**
   * Find items matching a filter
   */
  filter(predicate: (item: T) => boolean): T[] {
    return this.getAll().filter(predicate);
  }

  /**
   * Find first item matching condition
   */
  find(predicate: (item: T) => boolean): T | undefined {
    return this.getAll().find(predicate);
  }

  /**
   * Check if item exists
   */
  exists(id: number): boolean {
    return this.items.has(id);
  }

  /**
   * Count total items
   */
  count(): number {
    return this.items.size;
  }

  /**
   * Clear all items
   */
  clear(): void {
    this.items.clear();
  }
}

// ============================================
// ✅ TODO: Add Additional Methods
// ============================================
// Extend the Repository class with:
// - findMany(ids: number[]): T[]
// - updateMany(updates: Map<number, Partial<T>>): T[]
// - deleteMany(ids: number[]): number (returns count deleted)
// - paginate(page: number, pageSize: number): T[]

// Your code here:
