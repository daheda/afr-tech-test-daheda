export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  createdAt: Date;
  updatedAt: Date;
}

export type ContactInput = Omit<Contact, "id" | "createdAt" | "updatedAt">;

export interface ValidationErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
}

// Validation helpers
export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validatePhone(phone: string): boolean {
  // Accepts formats: +1-555-555-5555, (555) 555-5555, 555-555-5555, +15555555555, etc.
  return /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{6,14}$/.test(phone.trim());
}

export function validateContact(input: Partial<ContactInput>): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!input.firstName?.trim()) {
    errors.firstName = "First name is required";
  } else if (input.firstName.trim().length < 2) {
    errors.firstName = "First name must be at least 2 characters";
  }

  if (!input.lastName?.trim()) {
    errors.lastName = "Last name is required";
  } else if (input.lastName.trim().length < 2) {
    errors.lastName = "Last name must be at least 2 characters";
  }

  if (!input.email?.trim()) {
    errors.email = "Email address is required";
  } else if (!validateEmail(input.email.trim())) {
    errors.email = "Please enter a valid email address";
  }

  if (input.phone && input.phone.trim() && !validatePhone(input.phone.trim())) {
    errors.phone = "Please enter a valid phone number (e.g. +1-555-555-5555)";
  }

  return errors;
}

// In-memory store (singleton)
let contacts: Contact[] = [
  {
    id: "1",
    firstName: "Alice",
    lastName: "Martin",
    email: "alice.martin@example.com",
    phone: "+1-514-555-0101",
    createdAt: new Date("2025-01-15"),
    updatedAt: new Date("2025-01-15"),
  },
  {
    id: "2",
    firstName: "Bob",
    lastName: "Tremblay",
    email: "bob.tremblay@example.com",
    phone: "+1-438-555-0202",
    createdAt: new Date("2025-02-10"),
    updatedAt: new Date("2025-02-10"),
  },
  {
    id: "3",
    firstName: "Claire",
    lastName: "Dubois",
    email: "claire.dubois@example.com",
    phone: "+1-450-555-0303",
    createdAt: new Date("2025-03-05"),
    updatedAt: new Date("2025-03-05"),
  },
];

let nextId = 4;

export const contactStore = {
  getAll(): Contact[] {
    return [...contacts];
  },

  getById(id: string): Contact | undefined {
    return contacts.find((c) => c.id === id);
  },

  create(input: ContactInput): Contact {
    const now = new Date();
    const contact: Contact = {
      id: String(nextId++),
      ...input,
      firstName: input.firstName.trim(),
      lastName: input.lastName.trim(),
      email: input.email.trim().toLowerCase(),
      phone: input.phone?.trim() || "",
      createdAt: now,
      updatedAt: now,
    };
    contacts.push(contact);
    return contact;
  },

  update(id: string, input: Partial<ContactInput>): Contact | null {
    const index = contacts.findIndex((c) => c.id === id);
    if (index === -1) return null;

    const updated: Contact = {
      ...contacts[index],
      ...input,
      firstName: (input.firstName ?? contacts[index].firstName).trim(),
      lastName: (input.lastName ?? contacts[index].lastName).trim(),
      email: (input.email ?? contacts[index].email).trim().toLowerCase(),
      phone: (input.phone ?? contacts[index].phone).trim(),
      updatedAt: new Date(),
    };
    contacts[index] = updated;
    return updated;
  },

  delete(id: string): boolean {
    const index = contacts.findIndex((c) => c.id === id);
    if (index === -1) return false;
    contacts.splice(index, 1);
    return true;
  },

  search(query: string): Contact[] {
    const q = query.toLowerCase().trim();
    if (!q) return this.getAll();
    return contacts.filter(
      (c) =>
        c.firstName.toLowerCase().includes(q) ||
        c.lastName.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.includes(q)
    );
  },
};
