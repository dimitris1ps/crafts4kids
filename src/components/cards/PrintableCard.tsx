"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cardHover } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface PrintableCardProps {
  title: string;
  image: string;
  color?: string;
  className?: string;
}

export function PrintableCard({
  title,
  image,
  color = "#CDB4DB",
  className,
}: PrintableCardProps) {
  return (
    <motion.div
      className={cn(
        "flex-shrink-0 w-[140px] snap-start overflow-hidden rounded-[var(--radius-lg)] bg-warm-white",
        className
      )}
      style={{ boxShadow: "var(--shadow-1)" }}
      variants={cardHover}
      initial="rest"
      whileHover="hover"
    >
      {/* Preview image */}
      <div className="relative aspect-square w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="140px"
        />
      </div>

      {/* Content */}
      <div className="p-3">
        <h4 className="text-sm font-semibold leading-tight text-text line-clamp-2">
          {title}
        </h4>
        <span className="mt-1.5 inline-flex rounded-full bg-mint/15 px-2 py-0.5 text-[11px] font-bold text-mint-dark">
          Free
        </span>
      </div>
    </motion.div>
  );
}
