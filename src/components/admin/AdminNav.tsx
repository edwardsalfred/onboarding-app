import Link from "next/link";

export function AdminNav() {
  return (
    <nav className="flex items-center space-x-4 lg:space-x-6">
      <Link
        href="/dashboard"
        className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        Dashboard
      </Link>
      <Link
        href="/contracts"
        className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        Contracts
      </Link>
      <Link
        href="/projects"
        className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        Projects
      </Link>
      <Link
        href="/crm"
        className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        CRM
      </Link>
      <Link
        href="/subscriptions"
        className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        Subscriptions
      </Link>
      <Link
        href="/forms"
        className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        Forms
      </Link>
      <Link
        href="/portal"
        className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        Client Portal
      </Link>
    </nav>
  );
}
