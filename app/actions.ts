"use server";
import { contactStore, validateContact, type ContactInput } from "@/store/contacts";
import { revalidatePath } from "next/cache";

export async function createContact(input: ContactInput) {
  const errors = validateContact(input);
  if (Object.keys(errors).length > 0) {
    return { success: false, error: "Validation failed", errors };
  }
  const contact = contactStore.create(input);
  revalidatePath("/contacts");
  return { success: true, contact };
}

export async function updateContact(id: string, input: Partial<ContactInput>) {
  const errors = validateContact({ ...contactStore.getById(id), ...input });
  if (Object.keys(errors).length > 0) {
    return { success: false, error: "Validation failed", errors };
  }
  const contact = contactStore.update(id, input);
  if (!contact) return { success: false, error: "Contact not found" };
  revalidatePath("/contacts");
  revalidatePath(`/contacts/edit/${id}`);
  return { success: true, contact };
}

export async function deleteContact(id: string) {
  const deleted = contactStore.delete(id);
  if (!deleted) return { success: false, error: "Contact not found" };
  revalidatePath("/contacts");
  return { success: true };
}

export async function getContacts() {
  return contactStore.getAll();
}

export async function getContact(id: string) {
  return contactStore.getById(id);
}

export async function searchContacts(query: string) {
  return contactStore.search(query);
}
