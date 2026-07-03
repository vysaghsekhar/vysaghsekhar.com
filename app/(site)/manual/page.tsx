import type { Metadata } from "next";
import { PrincipleSection } from "@/components/manual/PrincipleSection";
import { EmailCTA } from "@/components/manual/EmailCTA";

export const metadata: Metadata = {
  title: "Manual",
  description: "How Vysagh Sekhar thinks about design and works with teams.",
};

export default function ManualPage() {
  return (
    <div className="space-y-12">
      <p className="max-w-2xl text-meta">
        A short manual on how I think about design, and how I like to work with teams.
      </p>

      <PrincipleSection
        heading="My value system"
        principles={[
          {
            title: "Create",
            description:
              "If Users, Business, and Engineering form the three edges of a triangle, I see myself at the center — as a product designer.",
          },
          {
            title: "Shape",
            description: "A good fit for the team is better than someone who is highly skilled.",
          },
        ]}
      />

      <PrincipleSection
        heading="How I operate"
        principles={[
          {
            title: "Move",
            description:
              "Make it work with good quality, then make it exceptional — otherwise it can be outdated by the time you ship it.",
          },
          {
            title: "Think in products, not features",
            description:
              "Features are how products get built, but the product — not the feature list — is what should shape every decision.",
          },
          {
            title: "Breadboarding over wireframing",
            description: "An unpopular opinion: breadboarding beats wireframing.",
          },
        ]}
      />

      <EmailCTA />
    </div>
  );
}
