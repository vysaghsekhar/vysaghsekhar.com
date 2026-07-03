"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/lib/constants";

export interface WorkLookupEntry {
  index: string;
  company: string;
}

interface MorphingHeadlineProps {
  workLookup: Record<string, WorkLookupEntry>;
}

function resolveHeadline(pathname: string, workLookup: Record<string, WorkLookupEntry>) {
  if (pathname.startsWith("/work/")) {
    const slug = pathname.split("/")[2];
    const entry = slug ? workLookup[slug] : undefined;
    if (entry) return `${entry.index}-${entry.company}.`;
  }
  if (pathname.startsWith("/work")) return "Selected Work.";
  if (pathname.startsWith("/notes")) return "Notes.";
  if (pathname.startsWith("/manual")) return "Manual.";
  return `${siteConfig.name}.`;
}

export function MorphingHeadline({ workLookup }: MorphingHeadlineProps) {
  const pathname = usePathname();
  const headline = resolveHeadline(pathname, workLookup);

  return (
    <motion.div layout className="overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.h1
          key={headline}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl"
        >
          {headline}
        </motion.h1>
      </AnimatePresence>
    </motion.div>
  );
}
