import { siteConfig, socialLinks } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="mt-auto space-y-4 pt-8 text-sm">
      <p className="max-w-xs text-meta">{siteConfig.tagline}</p>
      <div>
        <p className="mb-1 font-medium">Connections</p>
        <ul className="flex flex-wrap gap-x-3 text-meta">
          {socialLinks.map((link, i) => (
            <li key={link.href} className="flex items-center gap-3">
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink underline-offset-4 hover:underline"
              >
                {link.label}
              </a>
              {i < socialLinks.length - 1 && <span aria-hidden="true">/</span>}
            </li>
          ))}
        </ul>
      </div>
      <p className="text-xs text-meta">&copy; {new Date().getFullYear()} {siteConfig.name}</p>
    </footer>
  );
}
