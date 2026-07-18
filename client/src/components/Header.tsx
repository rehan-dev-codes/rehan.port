import { useTheme } from '@/contexts/ThemeContext';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300">
      <div className="absolute inset-0 glass-dark dark:glass opacity-0 hover:opacity-100 transition-opacity duration-300" />
      <div className="relative container flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <svg
            viewBox="0 0 100 100"
            className="w-8 h-8 md:w-10 md:h-10 text-cyan-400"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M50 20L50 70M50 20L35 35M50 20L65 35"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="currentColor"
              strokeWidth="2"
              opacity="0.3"
            />
          </svg>
          <span className="font-sora font-bold text-lg md:text-xl hidden sm:inline">
            Rehan Ansari
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#home" className="text-sm font-medium hover:text-cyan-400 transition-colors">
            Home
          </a>
          <a href="#projects" className="text-sm font-medium hover:text-cyan-400 transition-colors">
            Projects
          </a>
          <a href="#embeds" className="text-sm font-medium hover:text-cyan-400 transition-colors">
            Embeds
          </a>
          <a href="#contact" className="text-sm font-medium hover:text-cyan-400 transition-colors">
            Contact
          </a>
        </nav>

        {/* Theme Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          className="rounded-full w-10 h-10 md:w-11 md:h-11 hover:bg-cyan-400/10 transition-all duration-300"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? (
            <Sun className="w-5 h-5 md:w-6 md:h-6 text-cyan-400" />
          ) : (
            <Moon className="w-5 h-5 md:w-6 md:h-6 text-cyan-400" />
          )}
        </Button>
      </div>
    </header>
  );
}
