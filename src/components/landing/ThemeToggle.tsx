import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="group w-9 h-9 rounded-full border border-border/40 bg-card/60 backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:border-accent/50 hover:neon-glow-accent cursor-pointer"
    >
      {isDark ? (
        <Sun size={15} className="text-muted-foreground group-hover:text-accent transition-colors duration-300" />
      ) : (
        <Moon size={15} className="text-muted-foreground group-hover:text-accent transition-colors duration-300" />
      )}
    </button>
  );
};

export default ThemeToggle;
