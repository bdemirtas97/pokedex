export type CacheEntry<T> = {
  createdAt: number;
  val: T;
};

export class Cache {
  readonly #cache = new Map<string, CacheEntry<unknown>>();
  readonly #interval: number;
  #reapIntervalId: NodeJS.Timeout | undefined;

  constructor(interval: number) {
    this.#interval = interval;
    this.#reapIntervalId = setInterval(() => this.#reap(), this.#interval);
  }

  add<T>(key: string, val: T): void {
    const entry: CacheEntry<T> = {
      createdAt: Date.now(),
      val
    };
    this.#cache.set(key, entry);
  }

  get<T>(key: string): T | undefined {
    const entry = this.#cache.get(key);
    if (!entry) return undefined;

    if (this.#isExpired(entry)) {
      this.#cache.delete(key);
      return undefined;
    }
    return entry.val as T;
  }

  stopReapLoop(): void {
    if (this.#reapIntervalId) {
      clearInterval(this.#reapIntervalId);
      this.#reapIntervalId = undefined;
    }
  }

  #reap(): void {
    for (const [key, entry] of this.#cache) {
      if (this.#isExpired(entry)) this.#cache.delete(key);
    }
  }

  #isExpired(entry: CacheEntry<unknown>): boolean {
    return Date.now() - entry.createdAt >= this.#interval;
  }
}
