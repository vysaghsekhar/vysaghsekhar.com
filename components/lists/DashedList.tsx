import { ListRow, type RowPreviewImage } from "@/components/lists/ListRow";

interface DashedListItem {
  href: string;
  index: string;
  title: string;
  meta?: string;
  previewImage?: RowPreviewImage;
}

export function DashedList({ items, label }: { items: DashedListItem[]; label: string }) {
  return (
    <ul className="border-t border-dashed border-hairline" aria-label={label}>
      {items.map((item) => (
        <ListRow key={item.href} {...item} />
      ))}
    </ul>
  );
}
