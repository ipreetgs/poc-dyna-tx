import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "../utils/cn";

export function ThemeToggle({ className }: { className?: string }) {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains("dark");
    setIsDark(isDarkMode);
    
    // Explicitly set dark mode on initial load if not set
    if (!document.documentElement.classList.contains("dark") && !document.documentElement.classList.contains("light")) {
       document.documentElement.classList.add("dark");
       setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors",
        className
      )}
      aria-label="Toggle theme"
    >
      {isDark ? (
        <Sun className="w-5 h-5 text-slate-300 hover:text-white" />
      ) : (
        <Moon className="w-5 h-5 text-slate-700 hover:text-black" />
      )}
    </button>
  );
}
