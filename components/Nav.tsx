"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [{ href: "/writing", label: "Writing" }];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="max-w-2xl mx-auto w-full px-6 py-8 flex items-center justify-between">
      <Link
        href="/"
        className="text-sm font-medium text-foreground hover:text-muted transition-colors"
      >
        Adarsh Shinde
      </Link>
      <div className="flex gap-6">
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={`text-sm transition-colors ${
              pathname.startsWith(href)
                ? "text-foreground underline underline-offset-4"
                : "text-muted hover:text-foreground"
            }`}
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
