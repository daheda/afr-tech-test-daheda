"use client";
import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { deleteContact } from "@/app/actions";
import type { Contact } from "@/store/contacts";
import { cn } from "@/lib/utils";

export function ContactsTableClient({ initialContacts }: { initialContacts: Contact[] }) {
  const [contacts, setContacts] = useState(initialContacts);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleDelete = (id: string, name: string) => {
    if (!confirm(`Delete ${name}? This cannot be undone.`)) return;
    setDeletingId(id);
    startTransition(async () => {
      const res = await deleteContact(id);
      if (res.success) {
        setContacts((prev) => prev.filter((c) => c.id !== id));
      }
      setDeletingId(null);
      router.refresh();
    });
  };

  if (contacts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center rounded-xl border border-dashed border-border">
        <i className="ri-contacts-book-2-line text-4xl text-muted-foreground mb-3" />
        <h3 className="font-heading font-semibold text-foreground mb-1">No contacts yet</h3>
        <p className="text-sm text-muted-foreground mb-4">Add your first contact to get started.</p>
        <Link href="/contacts/new">
          <Button size="sm" className="gap-1.5">
            <i className="ri-user-add-line" />
            Add Contact
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border overflow-hidden bg-card">
      {/* Table Header */}
      <div className="hidden sm:grid grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1fr)_auto] gap-4 px-5 py-3 bg-muted/50 border-b border-border text-xs font-semibold text-muted-foreground uppercase tracking-wider">
        <span>Name</span>
        <span>Email</span>
        <span>Phone</span>
        <span className="text-right">Actions</span>
      </div>

      <div className="divide-y divide-border">
        {contacts.map((contact) => (
          <div
            key={contact.id}
            className={cn(
              "flex flex-col sm:grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1fr)_auto] gap-2 sm:gap-4 px-5 py-4 hover:bg-muted/30 transition-colors",
              deletingId === contact.id && "opacity-50 pointer-events-none"
            )}
          >
            {/* Avatar + Name */}
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-heading font-semibold text-xs flex-shrink-0">
                {contact.firstName[0]}{contact.lastName[0]}
              </div>
              <span className="font-medium text-sm text-foreground truncate">
                {contact.firstName} {contact.lastName}
              </span>
            </div>

            {/* Email */}
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground min-w-0 sm:pl-0 pl-11">
              <i className="ri-mail-line flex-shrink-0 text-xs" />
              <span className="truncate">{contact.email}</span>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground sm:pl-0 pl-11">
              <i className="ri-phone-line flex-shrink-0 text-xs" />
              <span>{contact.phone || <span className="italic text-xs">—</span>}</span>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1 sm:justify-end pl-11 sm:pl-0">
              <Link href={`/contacts/edit/${contact.id}`}>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary" title="Edit">
                  <i className="ri-edit-2-line text-sm" />
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-destructive"
                title="Delete"
                onClick={() => handleDelete(contact.id, `${contact.firstName} ${contact.lastName}`)}
                disabled={isPending}
              >
                <i className="ri-delete-bin-2-line text-sm" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
