import { MorphingHeadline, type WorkLookupEntry } from "@/components/motion/MorphingHeadline";
import { SiteFooter } from "@/components/layout/SiteFooter";

interface LeftPanelProps {
  workLookup: Record<string, WorkLookupEntry>;
}

export function LeftPanel({ workLookup }: LeftPanelProps) {
  return (
    <aside
      aria-label="Profile"
      className="flex h-full flex-col px-6 py-10 sm:px-10 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)]"
    >
      <MorphingHeadline workLookup={workLookup} />
      <SiteFooter />
    </aside>
  );
}
