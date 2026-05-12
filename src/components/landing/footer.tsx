import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background px-4 py-10 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <Link href="/" className="text-2xl font-black text-primary">
            Bukit
          </Link>
          <p className="mt-2 text-sm text-muted-foreground">
            Book trusted part-time cleaners near you.
          </p>
        </div>

        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Bukit. All rights reserved.
        </p>
      </div>
    </footer>
  );
}