"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, siteConfig } from "@/lib/constants";

export function TopNav() {
  const pathname = usePathname();

  return (
    <header className="border-b border-hairline">
      <div className="flex h-16 items-center justify-between px-6 sm:px-10">
        <Link href="/" className="font-bold tracking-tight">
          {siteConfig.name}
        </Link>

        <nav aria-label="Primary navigation">
          <ul className="flex items-center gap-6 text-sm font-medium">
            {navItems.map((item) => {
              const isActive = pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={isActive ? "text-ink" : "text-meta hover:text-ink"}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <a
          href={`mailto:${siteConfig.contactEmail}`}
          className="text-sm font-medium hover:underline"
        >
          Contact
        </a>
      </div>
    </header>
  );
}
