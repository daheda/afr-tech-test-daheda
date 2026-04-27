"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Contact } from "@/store/contacts";
import { cn } from "@/lib/utils";

type FilterField = "all" | "name" | "email" | "phone";

export function SearchClient({ contacts }: { contacts: Contact[] }) {
  const [query, setQuery] = useState("");
  const [filterField, setFilterField] = useState<FilterField>("all");

  const filters: { key: FilterField; label: string; icon: string }[] = [
    { key: "all", label: "All Fields", icon: "ri-list-check-3" },
    { key: "name", label: "Name", icon: "ri-user-line" },
    { key: "email", label: "Email", icon: "ri-mail-line" },
    { key: "phone", label: "Phone", icon: "ri-phone-line" },
  ];

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return contacts;
    return contacts.filter((c) => {
      switch (filterField) {
        case "name":
          return (
            c.firstName.toLowerCase().includes(q) ||
            c.lastName.toLowerCase().includes(q) ||
            `${c.firstName} ${c.lastName}`.toLowerCase().includes(q)
          );
        case "email":
          return c.email.toLowerCase().includes(q);
        case "phone":
          return c.phone.includes(q);
        default:
          return (
            c.firstName.toLowerCase().includes(q) ||
            c.lastName.toLowerCase().includes(q) ||
            c.email.toLowerCase().includes(q) ||
            c.phone.includes(q)
          );
      }
    });
  }, [contacts, query, filterField]);

  const highlight = (text: string) => {
    const q = query.trim();
    if (!q) return text;
    const idx = text.toLowerCase().indexOf(q.toLowerCase());
    if (idx === -1) return text;
    return (
      <>
        {text.slice(0, idx)}
        <mark className="bg-primary/20 text-primary rounded px-0.5">{text.slice(idx, idx + q.length)}</mark>
        {text.slice(idx + q.length)}
      </>
    );
  };

  return (
    <div className="max-w-3xl space-y-5">
      {/* Search bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <i className="ri-search-2-line absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm pointer-events-none" />
          <Input
            placeholder="Search contacts…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9 h-10"
            autoFocus
          />
        </div>
        {query && (
          <Button variant="ghost" size="icon" className="h-10 w-10 text-muted-foreground" onClick={() => setQuery("")}>
            <i className="ri-close-line" />
          </Button>
        )}
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilterField(f.key)}
            className={cn(
              "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors",
              filterField === f.key
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
            )}
          >
            <i className={f.icon} />
            {f.label}
          </button>
        ))}
      </div>

      {/* Results count */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Badge variant="secondary">{results.length}</Badge>
        {query ? `result${results.length !== 1 ? "s" : ""} for "${query}"` : "contacts total"}
      </div>

      {/* Results */}
      {results.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center rounded-xl border border-dashed border-border">
          <i className="ri-search-2-line text-3xl text-muted-foreground mb-2" />
          <p className="font-medium text-foreground mb-1">No results found</p>
          <p className="text-sm text-muted-foreground">Try a different search term or filter.</p>
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-card divide-y divide-border overflow-hidden">
          {results.map((contact) => (
            <div key={contact.id} className="flex items-center gap-4 px-5 py-4 hover:bg-muted/30 transition-colors">
              <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-heading font-semibold text-sm flex-shrink-0">
                {contact.firstName[0]}{contact.lastName[0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm text-foreground">
                  {highlight(`${contact.firstName} ${contact.lastName}`)}
                </p>
                <p className="text-xs text-muted-foreground truncate flex items-center gap-1.5 mt-0.5">
                  <i className="ri-mail-line" />
                  {highlight(contact.email)}
                  {contact.phone && (
                    <>
                      <span className="mx-1">·</span>
                      <i className="ri-phone-line" />
                      {highlight(contact.phone)}
                    </>
                  )}
                </p>
              </div>
              <Link href={`/contacts/edit/${contact.id}`}>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary flex-shrink-0">
                  <i className="ri-edit-2-line text-sm" />
                </Button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
