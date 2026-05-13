"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useState } from "react";

export default function ToggleMode() {
   const { theme, setTheme } = useTheme();
   const [mounted] = useState(true);


   if (!mounted) return null;

   const isDark = theme === "dark";

   return (
      <button
         onClick={() => setTheme(isDark ? "light" : "dark")}
         className="
        group
        relative
        flex
        h-11
        w-11
        items-center
        justify-center
        overflow-hidden
        rounded-2xl
        border
        border-border
        bg-background/70
        backdrop-blur
        transition-all
        duration-300
        hover:scale-105
        hover:border-primary
        hover:shadow-lg
        active:scale-95
      "
      >
         <span
            className="
          absolute
          inset-0
          bg-gradient-to-br
          from-yellow-400/20
          to-orange-500/20
          opacity-0
          transition-opacity
          duration-300
          dark:from-blue-500/20
          dark:to-purple-500/20
          group-hover:opacity-100
        "
         />

         <div className="relative">
            {isDark ? (
               <Sun
                  className="
              h-5
              w-5
              rotate-0
              text-yellow-400
              transition-all
              duration-500
              group-hover:rotate-180
            "
               />
            ) : (
               <Moon
                  className="
              h-5
              w-5
              rotate-0
              text-slate-700
              transition-all
              duration-500
              group-hover:-rotate-12
              dark:text-slate-200
            "
               />
            )}
         </div>
      </button>
   );
}