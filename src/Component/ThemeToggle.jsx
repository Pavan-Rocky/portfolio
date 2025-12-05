// src/Component/ThemeToggle.jsx
import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "../lib/utils";

export const ThemeToggle = () => {
  const [isDarkMode, setDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      const storedTheme = localStorage.getItem("theme");
      if (storedTheme === "dark" || (!storedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
        return true;
      }
    }
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        // Added 'bg-secondary/50' so you can see the button circle even if icons fail
        // Added 'z-50' to ensure it sits on top of other elements
        "relative inline-flex items-center justify-center p-2 rounded-full transition-all duration-300",
        "bg-secondary/20 hover:bg-primary/20 focus:outline-none z-50",
        "w-10 h-10 cursor-pointer" 
      )}
      aria-label="Toggle Theme"
    >
      <Sun 
        className={cn(
          "h-6 w-6 transition-all duration-500 absolute", 
          isDarkMode ? "opacity-0 rotate-90 scale-0" : "opacity-100 rotate-0 scale-100 text-yellow-500 fill-yellow-500"
        )} 
      />
      <Moon 
        className={cn(
          "h-6 w-6 transition-all duration-500 absolute", 
          isDarkMode ? "opacity-100 rotate-0 scale-100 text-white-400 fill-black-400" : "opacity-0 -rotate-90 scale-0"
        )} 
      />
    </button>
  );
};