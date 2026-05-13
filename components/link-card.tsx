"use client";

import { motion } from "framer-motion";
import { IconHelper } from "./icon-helper";
import { cn } from "@/lib/utils";
import { MoreHorizontal } from "lucide-react";

interface LinkCardProps {
  id: string;
  title: string;
  url: string;
  icon: string;
  index: number;
}

export function LinkCard({ id, title, url, icon, index }: LinkCardProps) {
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: index * 0.1, type: "spring", stiffness: 100, damping: 12 }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "group relative flex items-center justify-between p-2 pr-4 w-full rounded-[32px]",
        "glass-panel hover:bg-white/60 dark:hover:bg-white/10 transition-all duration-300 overflow-hidden"
      )}
    >
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white dark:bg-black/50 text-foreground shadow-sm group-hover:scale-110 transition-transform duration-300">
          <IconHelper name={icon} className="w-5 h-5 text-foreground/80" />
        </div>
        <span className="font-semibold text-foreground tracking-wide text-sm md:text-base">
          {title}
        </span>
      </div>

      <div className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
        <MoreHorizontal className="w-5 h-5 text-foreground/50" />
      </div>
    </motion.a>
  );
}
