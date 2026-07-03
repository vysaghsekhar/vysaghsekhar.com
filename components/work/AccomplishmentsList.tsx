export function AccomplishmentsList({ items }: { items: string[] }) {
  if (items.length === 0) return null;

  return (
    <div>
      <h2 className="mb-3 text-sm font-medium uppercase tracking-wide text-meta">
        Key accomplishments
      </h2>
      <ul className="list-disc space-y-2 pl-5">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
