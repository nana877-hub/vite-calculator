import { describe, it, expect } from "vitest";
import { calculate, isDivideByZero, formatOperator } from "../src/function";

describe("calculate関数のテスト", () => {
  it("足し算ができる", () => {
    expect(calculate(2, 3, "+")).toBe(5);
  });

  it("引き算ができる", () => {
    expect(calculate(5, 3, "-")).toBe(2);
  });

  it("掛け算ができる", () => {
    expect(calculate(4, 3, "*")).toBe(12);
  });

  it("割り算ができる", () => {
    expect(calculate(6, 3, "/")).toBe(2);
  });
});

describe("isDivideByZero関数のテスト", () => {
  it("0除算の場合trueになる", () => {
    expect(isDivideByZero("/", 0)).toBe(true);
  });

  it("0除算ではない場合falseになる", () => {
    expect(isDivideByZero("/", 2)).toBe(false);
  });
});

describe("formatOperator関数のテスト", () => {
  it("* を × に変換する", () => {
    expect(formatOperator("*")).toBe("×");
  });

  it("/ を ÷ に変換する", () => {
    expect(formatOperator("/")).toBe("÷");
  });

  it("+ はそのまま返す", () => {
    expect(formatOperator("+")).toBe("+");
  });
});
