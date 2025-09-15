import React from "react";

export const getThemeStyles = (theme: string) => {
  switch (theme) {
    case "modern":
      return {
        container: "bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/30 shadow-lg",
        header: "text-primary bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent",
        accent: "text-secondary",
        background: "bg-gradient-to-br from-primary/5 to-secondary/5",
        icon: "text-primary",
        badge: "bg-primary/10 border-primary/30 text-primary",
        decorative: (
          <div className="absolute top-4 right-4 opacity-20">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full blur-xl"></div>
          </div>
        ),
      };
    case "elegant":
      return {
        container: "bg-gradient-to-br from-slate-50 to-white border-slate-200 shadow-xl",
        header: "text-slate-800 font-serif",
        accent: "text-slate-600",
        background: "bg-slate-50/30",
        icon: "text-slate-600",
        badge: "bg-slate-100 border-slate-200 text-slate-700",
        decorative: (
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-slate-400 to-transparent"></div>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-slate-400 to-transparent"></div>
          </div>
        ),
      };
    case "festive":
      return {
        container: "bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 border-pink-200 shadow-lg",
        header: "text-pink-600 font-bold",
        accent: "text-purple-600",
        background: "bg-gradient-to-br from-pink-50/50 to-purple-50/50",
        icon: "text-pink-500",
        badge: "bg-pink-100 border-pink-200 text-pink-700",
        decorative: (
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-8 right-12 w-6 h-6 text-pink-400 opacity-60">✨</div>
            <div className="absolute top-16 left-12 w-4 h-4 text-purple-400 opacity-40">💖</div>
            <div className="absolute bottom-12 left-16 w-4 h-4 text-indigo-400 opacity-50">✨</div>
          </div>
        ),
      };
    case "minimalist":
      return {
        container: "bg-white border-gray-200 shadow-sm",
        header: "text-gray-900 font-light tracking-wide",
        accent: "text-gray-600",
        background: "bg-white",
        icon: "text-gray-500",
        badge: "bg-gray-100 border-gray-200 text-gray-700",
        decorative: <div className="absolute top-0 left-0 w-full h-1 bg-gray-900"></div>,
      };
    case "dark":
      return {
        container: "dark:bg-gray-900/80 dark:border-gray-700/50 dark:shadow-2xl dark:backdrop-blur-lg transition-all duration-300 hover:dark:border-sky-400/60 hover:shadow-sky-400/10",
        header: "dark:text-transparent dark:bg-gradient-to-r dark:from-white dark:to-gray-400 dark:bg-clip-text",
        accent: "dark:text-sky-400",
        background: "dark:bg-gray-900",
        icon: "dark:text-sky-400",
        badge: "dark:bg-sky-400/10 dark:border-sky-400/30 dark:text-sky-300",
        decorative: (
            <div className="absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute -top-1/4 -left-1/4 h-[200%] w-[200%] animate-aurora bg-[radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"></div>
            </div>
        ),
      };
    default: // classic
      return {
        container: "bg-card border-border shadow-md",
        header: "text-foreground",
        accent: "text-primary",
        background: "bg-background",
        icon: "text-primary",
        badge: "bg-secondary/10 border-secondary/20 text-secondary",
        decorative: null,
      };
  }
};

export const themeOptions = [
  { value: "classic", label: "Classic" },
  { value: "modern", label: "Modern" },
  { value: "elegant", label: "Elegant" },
  { value: "festive", label: "Festive" },
  { value: "minimalist", label: "Minimalist" },
  { value: "dark", label: "Dark" },
];
