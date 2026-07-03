interface Principle {
  title: string;
  description: string;
}

export function PrincipleSection({
  heading,
  principles,
}: {
  heading: string;
  principles: Principle[];
}) {
  return (
    <section>
      <h2 className="mb-4 text-sm font-medium uppercase tracking-wide text-meta">{heading}</h2>
      <ul className="space-y-6">
        {principles.map((principle) => (
          <li key={principle.title} className="border-b border-dashed border-hairline pb-6">
            <h3 className="mb-1 font-bold">{principle.title}</h3>
            <p className="text-meta">{principle.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
