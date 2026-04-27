import { describe, it, expect } from "vitest";
import { validateContact, validateEmail, validatePhone } from "../store/contacts";

describe("validateEmail", () => {
  it("accepts valid email addresses", () => {
    expect(validateEmail("alice@example.com")).toBe(true);
    expect(validateEmail("user.name+tag@subdomain.org")).toBe(true);
    expect(validateEmail("user@domain.co.uk")).toBe(true);
  });

  it("rejects invalid email addresses", () => {
    expect(validateEmail("notanemail")).toBe(false);
    expect(validateEmail("missing@")).toBe(false);
    expect(validateEmail("@nodomain.com")).toBe(false);
    expect(validateEmail("spaces in@email.com")).toBe(false);
    expect(validateEmail("")).toBe(false);
  });
});

describe("validatePhone", () => {
  it("accepts valid phone numbers", () => {
    expect(validatePhone("+1-514-555-0101")).toBe(true);
    expect(validatePhone("+15145550101")).toBe(true);
    expect(validatePhone("(514) 555-0101")).toBe(true);
    expect(validatePhone("514-555-0101")).toBe(true);
    expect(validatePhone("5145550101")).toBe(true);
  });

  it("rejects invalid phone numbers", () => {
    expect(validatePhone("abc")).toBe(false);
    expect(validatePhone("123")).toBe(false); // too short
    expect(validatePhone("hello world")).toBe(false);
  });
});

describe("validateContact", () => {
  it("returns no errors for a valid contact", () => {
    const errors = validateContact({
      firstName: "Alice",
      lastName: "Martin",
      email: "alice@example.com",
      phone: "+1-514-555-0101",
    });

    expect(errors).toEqual({});
  });

  it("requires firstName", () => {
    const errors = validateContact({ firstName: "", lastName: "Martin", email: "a@b.com" });
    expect(errors.firstName).toBeDefined();
  });

  it("requires lastName", () => {
    const errors = validateContact({ firstName: "Alice", lastName: "", email: "a@b.com" });
    expect(errors.lastName).toBeDefined();
  });

  it("requires email", () => {
    const errors = validateContact({ firstName: "Alice", lastName: "Martin", email: "" });
    expect(errors.email).toBeDefined();
  });

  it("rejects invalid email format", () => {
    const errors = validateContact({ firstName: "Alice", lastName: "Martin", email: "notvalid" });
    expect(errors.email).toBeDefined();
    expect(errors.email).toContain("valid email");
  });

  it("requires firstName to be at least 2 chars", () => {
    const errors = validateContact({ firstName: "A", lastName: "Martin", email: "a@b.com" });
    expect(errors.firstName).toBeDefined();
  });

  it("requires lastName to be at least 2 chars", () => {
    const errors = validateContact({ firstName: "Alice", lastName: "M", email: "a@b.com" });
    expect(errors.lastName).toBeDefined();
  });

  it("validates phone format when provided", () => {
    const errors = validateContact({
      firstName: "Alice",
      lastName: "Martin",
      email: "alice@example.com",
      phone: "badphone",
    });

    expect(errors.phone).toBeDefined();
  });

  it("phone is optional — no error when omitted", () => {
    const errors = validateContact({
      firstName: "Alice",
      lastName: "Martin",
      email: "alice@example.com",
    });

    expect(errors.phone).toBeUndefined();
  });

  it("phone is optional — no error when empty string", () => {
    const errors = validateContact({
      firstName: "Alice",
      lastName: "Martin",
      email: "alice@example.com",
      phone: "",
    });

    expect(errors.phone).toBeUndefined();
  });

  it("returns multiple errors when multiple fields are invalid", () => {
    const errors = validateContact({ firstName: "", lastName: "", email: "" });
    expect(Object.keys(errors).length).toBeGreaterThanOrEqual(3);
  });
});
