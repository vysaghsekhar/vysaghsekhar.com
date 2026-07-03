interface MetadataRow {
  label: string;
  value: string;
}

export function MetadataTable({ rows }: { rows: MetadataRow[] }) {
  return (
    <dl className="border-t border-dashed border-hairline">
      {rows.map((row) => (
        <div
          key={row.label}
          className="grid grid-cols-[minmax(120px,1fr)_3fr] gap-4 border-b border-dashed border-hairline py-4"
        >
          <dt className="font-medium">{row.label}</dt>
          <dd className="text-meta">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
