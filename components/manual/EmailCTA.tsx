import { siteConfig } from "@/lib/constants";

export function EmailCTA() {
  return (
    <section className="border-t border-hairline pt-8">
      <p>
        Interested in working together?{" "}
        <a href={`mailto:${siteConfig.contactEmail}`} className="font-bold underline">
          Email me
        </a>
        .
      </p>
    </section>
  );
}
