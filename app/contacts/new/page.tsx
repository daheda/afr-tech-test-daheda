"use client";
import { ContactForm } from "@/components/ContactForm";
import { createContact } from "@/app/actions";
import type { ContactInput } from "@/store/contacts";

export default function NewContactPage() {
  const handleSubmit = async (data: ContactInput) => {
    const result = await createContact(data);
    return { success: result.success, error: (result as { error?: string }).error };
  };

  return (
    <div className="w-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-10 py-8">
      <div className="max-w-2xl">
        <div className="mb-6">
          <h1 className="text-2xl font-heading font-bold text-foreground flex items-center gap-2">
            <i className="ri-user-add-line text-primary" />
            New Contact
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">Fill in the details below to create a new contact. Fields marked with * are required.</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <ContactForm mode="create" onSubmit={handleSubmit} />
        </div>
      </div>
    </div>
  );
}
