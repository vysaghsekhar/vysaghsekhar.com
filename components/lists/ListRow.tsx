"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export interface RowPreviewImage {
  src: string;
  alt: string;
}

interface ListRowProps {
  href: string;
  index: string;
  title: string;
  meta?: string;
  previewImage?: RowPreviewImage;
}

const PREVIEW_WIDTH = 320;
const PREVIEW_HEIGHT = 180;

export function ListRow({ href, index, title, meta, previewImage }: ListRowProps) {
  const [hovered, setHovered] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const hoverHandlers = previewImage
    ? {
        onMouseEnter: () => setHovered(true),
        onMouseLeave: () => setHovered(false),
        onMouseMove: (e: React.MouseEvent) => setPos({ x: e.clientX, y: e.clientY }),
      }
    : {};

  return (
    <li className="border-b border-dashed border-hairline">
      <Link
        href={href}
        className="row-hover group flex items-baseline justify-between gap-4 py-4 hover:font-bold"
        {...hoverHandlers}
      >
        <span className="truncate">
          {title}
          {meta && <span className="ml-3 text-sm text-meta group-hover:text-ink">{meta}</span>}
        </span>
        <span className="shrink-0 text-sm text-meta group-hover:text-ink">{index}</span>
      </Link>

      {previewImage && (
        <AnimatePresence>
          {hovered && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="pointer-events-none fixed z-50 hidden [@media(hover:hover)]:block"
              style={{
                left: Math.min(pos.x + 24, window.innerWidth - PREVIEW_WIDTH - 16),
                top: Math.max(16, pos.y - PREVIEW_HEIGHT / 2),
              }}
            >
              <Image
                src={previewImage.src}
                alt=""
                width={PREVIEW_WIDTH}
                height={PREVIEW_HEIGHT}
                className="rounded-md border border-hairline object-cover shadow-xl"
              />
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </li>
  );
}
