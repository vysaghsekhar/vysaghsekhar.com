"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";
import { panelTransition } from "@/lib/motion-variants";

export function RightPanelShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <main id="main-content" className="min-w-0 flex-1 px-6 py-10 sm:px-10">
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={panelTransition}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
