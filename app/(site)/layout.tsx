import { getAllWork } from "@/lib/content";
import { SkipLink } from "@/components/layout/SkipLink";
import { TopNav } from "@/components/layout/TopNav";
import { LeftPanel } from "@/components/layout/LeftPanel";
import { RightPanelShell } from "@/components/layout/RightPanelShell";
import type { WorkLookupEntry } from "@/components/motion/MorphingHeadline";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const workLookup = getAllWork().reduce<Record<string, WorkLookupEntry>>((acc, entry) => {
    acc[entry.frontmatter.slug] = {
      index: entry.frontmatter.index,
      company: entry.frontmatter.company,
    };
    return acc;
  }, {});

  return (
    <>
      <SkipLink />
      <TopNav />
      <div className="mx-auto flex max-w-7xl flex-col lg:flex-row">
        <div className="lg:w-[var(--panel-width)] lg:shrink-0 lg:border-r lg:border-hairline">
          <LeftPanel workLookup={workLookup} />
        </div>
        <RightPanelShell>{children}</RightPanelShell>
      </div>
    </>
  );
}
