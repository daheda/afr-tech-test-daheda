import { SearchClient } from "./SearchClient";
import { getContacts } from "@/app/actions";

export default async function SearchPage() {
  const contacts = await getContacts();

  return (
    <div className="w-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-10 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-heading font-bold text-foreground flex items-center gap-2">
          <i className="ri-search-2-line text-primary" />
          Search & Filter
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Search by name, email, or phone number.
        </p>
      </div>
      <SearchClient contacts={contacts} />
    </div>
  );
}
