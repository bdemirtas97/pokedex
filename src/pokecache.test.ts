import { Cache } from "./pokecache.js";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

describe("Cache", () => {
  const INTERVAL = 5000;
  let cache: Cache;

  beforeEach(() => {
    vi.useFakeTimers(); // Cache'ten önce çağrılmalı
    cache = new Cache(INTERVAL);
  });

  afterEach(() => {
    cache.stopReapLoop();
    vi.useRealTimers();
  });

  it("eklenen değeri döner", () => {
    cache.add("first", "some url");
    expect(cache.get("first")).toBe("some url");
  });

  it("süresi dolan kaydı siler", () => {
    cache.add("first", "some url" );

    vi.advanceTimersByTime(INTERVAL - 1);
    expect(cache.get("first")).toBeDefined();

    vi.advanceTimersByTime(1);
    expect(cache.get("first")).toBeUndefined();
  });
});
