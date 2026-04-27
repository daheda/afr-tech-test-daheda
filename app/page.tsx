import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getContacts } from "./actions";

export default async function Home() {
  const contacts = await getContacts();

  const stats = [
    { label: "Total Contacts", value: contacts.length, icon: "ri-contacts-book-2-fill", color: "text-primary" },
    { label: "Added This Month", value: contacts.filter(c => {
      const now = new Date();
      return c.createdAt.getMonth() === now.getMonth() && c.createdAt.getFullYear() === now.getFullYear();
    }).length, icon: "ri-user-add-fill", color: "text-emerald-600" },
    { label: "With Phone", value: contacts.filter(c => c.phone).length, icon: "ri-phone-fill", color: "text-violet-600" },
  ];

  const features = [
    { icon: "ri-user-add-line", title: "Add Contacts", desc: "Quickly add new contacts with full validation", href: "/contacts/new", cta: "Add Contact" },
    { icon: "ri-contacts-book-2-line", title: "Manage Contacts", desc: "View, edit, and delete all your saved contacts", href: "/contacts", cta: "View All" },
    { icon: "ri-search-2-line", title: "Search & Filter", desc: "Find contacts instantly by name, email, or phone", href: "/contacts/search", cta: "Search" },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="w-full px-4 sm:px-6 lg:px-10 py-20 border-b border-border bg-gradient-to-br from-primary/5 via-background to-accent/30">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20 mb-6">
            <i className="ri-sparkling-2-line" />
            Contact Management Made Simple
          </div>
          <h1 className="text-5xl sm:text-6xl font-heading font-bold tracking-tight text-foreground mb-6 leading-tight">
            Your Contacts,<br />
            <span className="text-primary">All in One Place</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed">
            Organise, manage and find your contacts effortlessly. Built with
            Next.js 15, Tailwind CSS v4 and shadcn/ui for a fast, modern experience.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/contacts/new">
              <Button size="lg" className="gap-2">
                <i className="ri-user-add-line text-base" />
                Add Your First Contact
              </Button>
            </Link>
            <Link href="/contacts">
              <Button size="lg" variant="outline" className="gap-2">
                <i className="ri-contacts-book-2-line text-base" />
                View Contacts
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="w-full px-4 sm:px-6 lg:px-10 py-10 border-b border-border bg-card">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-4 p-5 rounded-xl border border-border bg-background">
              <div className={`text-3xl ${stat.color}`}>
                <i className={stat.icon} />
              </div>
              <div>
                <div className="text-2xl font-heading font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="w-full px-4 sm:px-6 lg:px-10 py-16">
        <h2 className="text-2xl font-heading font-semibold text-foreground mb-2">What you can do</h2>
        <p className="text-muted-foreground mb-8">Everything you need to manage your contacts effectively.</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl">
          {features.map((f) => (
            <div key={f.title} className="group flex flex-col gap-4 p-6 rounded-xl border border-border bg-card hover:border-primary/40 hover:shadow-md transition-all">
              <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-xl group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <i className={f.icon} />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-foreground mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
              <Link href={f.href} className="mt-auto">
                <Button variant="outline" size="sm" className="gap-1.5 w-full">
                  {f.cta}
                  <i className="ri-arrow-right-line text-xs" />
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Contacts Preview */}
      {contacts.length > 0 && (
        <section className="w-full px-4 sm:px-6 lg:px-10 py-10 border-t border-border bg-muted/30">
          <div className="flex items-center justify-between mb-6 max-w-4xl">
            <h2 className="text-xl font-heading font-semibold">Recent Contacts</h2>
            <Link href="/contacts">
              <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground">
                View all <i className="ri-arrow-right-line text-xs" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl">
            {contacts.slice(0, 3).map((c) => (
              <div key={c.id} className="flex items-center gap-3 p-4 rounded-lg border border-border bg-card">
                <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-heading font-semibold text-sm flex-shrink-0">
                  {c.firstName[0]}{c.lastName[0]}
                </div>
                <div className="min-w-0">
                  <p className="font-medium text-sm text-foreground truncate">{c.firstName} {c.lastName}</p>
                  <p className="text-xs text-muted-foreground truncate">{c.email}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
