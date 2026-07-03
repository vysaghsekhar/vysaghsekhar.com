import Link from "next/link";

interface ListRowProps {
  href: string;
  index: string;
  title: string;
  meta?: string;
}

export function ListRow({ href, index, title, meta }: ListRowProps) {
  return (
    <li className="border-b border-dashed border-hairline">
      <Link
        href={href}
        className="row-hover group flex items-baseline justify-between gap-4 py-4 hover:font-bold"
      >
        <span className="truncate">
          {title}
          {meta && <span className="ml-3 text-sm text-meta group-hover:text-ink">{meta}</span>}
        </span>
        <span className="shrink-0 text-sm text-meta group-hover:text-ink">{index}</span>
      </Link>
    </li>
  );
}
