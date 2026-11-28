import { describe, it, expect } from "vitest";
import { formatCurrency } from "@/lib/currency";

describe("formatCurrency", () => {
  it("formats 149900 paise as ₹1,499", () => {
    const result = formatCurrency(149900);
    expect(result).toContain("1,499");
    expect(result).toContain("₹");
  });

  it("formats 249900 paise as ₹2,499", () => {
    const result = formatCurrency(249900);
    expect(result).toContain("2,499");
  });

  it("formats 299800 paise as ₹2,998", () => {
    const result = formatCurrency(299800);
    expect(result).toContain("2,998");
  });

  it("formats 749700 paise as ₹7,497", () => {
    const result = formatCurrency(749700);
    expect(result).toContain("7,497");
  });

  it("formats 1049500 paise as ₹10,495", () => {
    const result = formatCurrency(1049500);
    expect(result).toContain("10,495");
  });

  it("formats 1349300 paise as ₹13,493", () => {
    const result = formatCurrency(1349300);
    expect(result).toContain("13,493");
  });

  it("formats 0 paise as ₹0", () => {
    const result = formatCurrency(0);
    expect(result).toContain("0");
  });

  it("throws for non-integer input", () => {
    expect(() => formatCurrency(1499.5)).toThrow();
  });
});

