import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getContacts } from "@/app/actions";
import { ContactsTableClient } from "./ContactsTableClient";

export default async function ContactsPage() {
  const contacts = await getContacts();

  return (
    <div className="w-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-10 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground flex items-center gap-2">
            <i className="ri-contacts-book-2-line text-primary" />
            Contacts
            <Badge variant="secondary" className="ml-1 font-normal">{contacts.length}</Badge>
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">Manage your saved contacts</p>
        </div>
        <div className="flex gap-2">
          <Link href="/contacts/search">
            <Button variant="outline" size="sm" className="gap-1.5">
              <i className="ri-search-2-line" />
              Search
            </Button>
          </Link>
          <Link href="/contacts/new">
            <Button size="sm" className="gap-1.5">
              <i className="ri-user-add-line" />
              Add Contact
            </Button>
          </Link>
        </div>
      </div>
      <ContactsTableClient initialContacts={contacts} />
    </div>
  );
}
