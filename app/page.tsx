"use client";

import { motion } from "framer-motion";
import { LinkCard } from "@/components/link-card";
import { IconHelper } from "@/components/icon-helper";
import linksData from "@/data/links.json";
import { BadgeCheck } from "lucide-react";

export default function Home() {
  const { profile, categories, socials } = linksData;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
  };

  return (
    <main className="animated-bg relative min-h-screen flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden font-sans">
      
      {/* Optional Top Right Share Icon could go here, but ThemeToggle is there */}

      <div className="w-full max-w-[600px] mx-auto z-10 flex flex-col min-h-full">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: "spring", bounce: 0.5 }}
          className="flex flex-col items-center mb-8 text-center mt-8"
        >
          <div className="relative w-[110px] h-[110px] mb-4">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-pink-500 via-purple-500 to-indigo-500 animate-spin-slow blur-md opacity-70" />
            <img
              src={profile.avatar}
              alt={profile.name}
              className="relative rounded-full object-cover w-full h-full border-[4px] border-white dark:border-slate-900 shadow-2xl"
            />
          </div>
          <div className="flex items-center gap-1 mb-2">
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight drop-shadow-md">
              {profile.name}
            </h1>
            <BadgeCheck className="w-6 h-6 text-blue-500 fill-white dark:fill-slate-900" />
          </div>
          <p className="text-foreground/80 font-medium text-sm md:text-base max-w-sm drop-shadow-sm px-4">
            {profile.bio}
          </p>
        </motion.div>

        {/* Links Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="space-y-6 flex-1 w-full max-w-[500px] mx-auto"
        >
          {categories.map((category, catIndex) => (
            <motion.div key={catIndex} variants={itemVariants} className="space-y-3">
              {category.title && (
                <h2 className="text-xs font-bold tracking-widest text-foreground/70 uppercase ml-4 mb-1 drop-shadow-sm">
                  {category.title}
                </h2>
              )}
              <div className="flex flex-col gap-4">
                {category.links.map((link, linkIndex) => (
                  <LinkCard
                    key={link.id}
                    id={link.id}
                    title={link.title}
                    url={link.url}
                    icon={link.icon}
                    index={linkIndex}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Social Icons Dock Footer */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6, type: "spring" }}
          className="mt-12 mb-6 mx-auto"
        >
          <div className="glass-panel rounded-full px-6 py-3 flex justify-center items-center gap-6 shadow-xl">
            {socials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/80 hover:text-foreground hover:scale-125 transition-all duration-300 transform"
                aria-label={social.id}
              >
                <IconHelper name={social.icon} className="w-6 h-6 drop-shadow-sm" />
              </a>
            ))}
          </div>
        </motion.div>
        
        {/* Linktree style branding at the very bottom */}
        <motion.div 
           initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
           className="text-center pb-4 text-foreground/50 text-xs font-bold tracking-widest flex items-center justify-center gap-1"
        >
           <span>POWERED BY</span>
           <span className="text-foreground">ANTIGRAVITY</span>
        </motion.div>
      </div>
    </main>
  );
}
