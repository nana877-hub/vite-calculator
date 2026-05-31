import { describe, it, expect } from "vitest";
import { add } from "../src/math";

describe("add 関数のテスト", () => {
  it("1 + 2 は 3 になる", () => {
    expect(add(1, 2)).toBe(3);
  });

  it("0 + 0 は 0 になる", () => {
    expect(add(0, 0)).toBe(0);
  });

  it("-1 + -1 は -2 になる", () => {
    expect(add(-1, -1)).toBe(-2);
  });
});
