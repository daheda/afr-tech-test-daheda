import { describe, it, expect, beforeEach } from "vitest";
import { contactStore, type ContactInput } from "../store/contacts";

describe("contactStore", () => {
  let initialCount: number;

  beforeEach(() => {
    initialCount = contactStore.getAll().length;
  });

  const sample: ContactInput = {
    firstName: "Test",
    lastName: "User",
    email: "test.user@vitest.com",
    phone: "+1-555-000-9999",
  };

  it("getAll returns an array", () => {
    expect(Array.isArray(contactStore.getAll())).toBe(true);
  });

  it("create adds a contact and returns it with an id", () => {
    const contact = contactStore.create(sample);
    expect(contact.id).toBeDefined();
    expect(contact.firstName).toBe("Test");
    expect(contact.lastName).toBe("User");
    expect(contact.email).toBe("test.user@vitest.com");
    expect(contactStore.getAll().length).toBe(initialCount + 1);
  });

  it("create normalises email to lowercase", () => {
    const contact = contactStore.create({ ...sample, email: "UPPER@CASE.COM" });
    expect(contact.email).toBe("upper@case.com");
  });

  it("create trims whitespace from fields", () => {
    const contact = contactStore.create({ ...sample, firstName: "  Alice  ", lastName: " Bob " });
    expect(contact.firstName).toBe("Alice");
    expect(contact.lastName).toBe("Bob");
  });

  it("getById returns the contact when found", () => {
    const created = contactStore.create(sample);
    const found = contactStore.getById(created.id);
    expect(found).toBeDefined();
    expect(found?.id).toBe(created.id);
  });

  it("getById returns undefined for unknown id", () => {
    expect(contactStore.getById("non-existent-999")).toBeUndefined();
  });

  it("update modifies the contact and updates updatedAt", () => {
    const contact = contactStore.create(sample);
    const originalUpdatedAt = contact.updatedAt;
    const updated = contactStore.update(contact.id, { firstName: "Updated" });
    expect(updated).not.toBeNull();
    expect(updated?.firstName).toBe("Updated");
    expect(updated?.updatedAt.getTime()).toBeGreaterThanOrEqual(originalUpdatedAt.getTime());
  });

  it("update returns null for unknown id", () => {
    const result = contactStore.update("non-existent-999", { firstName: "X" });
    expect(result).toBeNull();
  });

  it("delete removes the contact", () => {
    const contact = contactStore.create(sample);
    const before = contactStore.getAll().length;
    const result = contactStore.delete(contact.id);
    expect(result).toBe(true);
    expect(contactStore.getAll().length).toBe(before - 1);
    expect(contactStore.getById(contact.id)).toBeUndefined();
  });

  it("delete returns false for unknown id", () => {
    expect(contactStore.delete("non-existent-999")).toBe(false);
  });

  it("search returns all contacts when query is empty", () => {
    const all = contactStore.getAll();
    expect(contactStore.search("").length).toBe(all.length);
  });

  it("search finds contacts by first name (case-insensitive)", () => {
    const contact = contactStore.create({ ...sample, firstName: "ZzzUniqueFirst" });
    const results = contactStore.search("zzzuniquefirst");
    expect(results.some((c) => c.id === contact.id)).toBe(true);
    contactStore.delete(contact.id);
  });

  it("search finds contacts by email", () => {
    const contact = contactStore.create({ ...sample, email: "unique.search.test@vitest.com" });
    const results = contactStore.search("unique.search.test");
    expect(results.some((c) => c.id === contact.id)).toBe(true);
    contactStore.delete(contact.id);
  });

  it("search returns empty array when nothing matches", () => {
    const results = contactStore.search("xyzzy-impossible-query-12345");
    expect(results).toEqual([]);
  });
});
