"use client";
import { ContactForm } from "@/components/ContactForm";
import { updateContact } from "@/app/actions";
import type { Contact, ContactInput } from "@/store/contacts";

export function EditContactClient({ contact }: { contact: Contact }) {
  const handleSubmit = async (data: ContactInput) => {
    const result = await updateContact(contact.id, data);
    return { success: result.success, error: (result as { error?: string }).error };
  };

  return (
    <ContactForm
      mode="edit"
      contactId={contact.id}
      initialValues={{
        firstName: contact.firstName,
        lastName: contact.lastName,
        email: contact.email,
        phone: contact.phone,
      }}
      onSubmit={handleSubmit}
    />
  );
}
