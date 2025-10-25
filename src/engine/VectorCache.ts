import {Layer, PathCommand, SkPath} from '@/types';
import {VectorEngine} from './VectorEngine';

interface CacheEntry {
  path: any; // SkPath
  commands: PathCommand[];
  timestamp: number;
}

export class VectorCache {
  private cache: Map<string, CacheEntry> = new Map();
  private maxSize: number = 100;
  private maxAge: number = 60000; // 1 minute

  constructor(maxSize?: number, maxAge?: number) {
    if (maxSize) this.maxSize = maxSize;
    if (maxAge) this.maxAge = maxAge;
  }

  get(layerId: string): any | null {
    const entry = this.cache.get(layerId);
    if (!entry) return null;

    // Check if entry is expired
    if (Date.now() - entry.timestamp > this.maxAge) {
      this.cache.delete(layerId);
      return null;
    }

    return entry.path;
  }

  set(layerId: string, path: any, commands: PathCommand[]) {
    // Evict oldest entries if cache is full
    if (this.cache.size >= this.maxSize) {
      const oldestKey = this.getOldestKey();
      if (oldestKey) {
        this.cache.delete(oldestKey);
      }
    }

    this.cache.set(layerId, {
      path,
      commands,
      timestamp: Date.now(),
    });
  }

  invalidate(layerId: string) {
    this.cache.delete(layerId);
  }

  clear() {
    this.cache.clear();
  }

  private getOldestKey(): string | null {
    let oldestKey: string | null = null;
    let oldestTime = Infinity;

    this.cache.forEach((entry, key) => {
      if (entry.timestamp < oldestTime) {
        oldestTime = entry.timestamp;
        oldestKey = key;
      }
    });

    return oldestKey;
  }

  getSize(): number {
    return this.cache.size;
  }

  cleanExpired() {
    const now = Date.now();
    const toDelete: string[] = [];

    this.cache.forEach((entry, key) => {
      if (now - entry.timestamp > this.maxAge) {
        toDelete.push(key);
      }
    });

    toDelete.forEach((key) => this.cache.delete(key));
  }
}

// Global cache instance
export const vectorCache = new VectorCache();

// Utility function to get or create cached path
export function getCachedPath(layerId: string, commands: PathCommand[]): any {
  let path = vectorCache.get(layerId);

  if (!path) {
    path = VectorEngine.commandsToSkiaPath(commands);
    vectorCache.set(layerId, path, commands);
  }

  return path;
}
