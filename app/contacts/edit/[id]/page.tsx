import { notFound } from "next/navigation";
import { getContact } from "@/app/actions";
import { EditContactClient } from "./EditContactClient";

export default async function EditContactPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const contact = await getContact(id);
  if (!contact) notFound();

  return (
    <div className="w-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-10 py-8">
      <div className="max-w-2xl">
        <div className="mb-6">
          <h1 className="text-2xl font-heading font-bold text-foreground flex items-center gap-2">
            <i className="ri-edit-2-line text-primary" />
            Edit Contact
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Editing: <span className="font-medium text-foreground">{contact.firstName} {contact.lastName}</span>
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <EditContactClient contact={contact} />
        </div>
      </div>
    </div>
  );
}
