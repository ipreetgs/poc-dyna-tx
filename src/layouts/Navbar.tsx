import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "../components/ThemeToggle";
import { cn } from "../utils/cn";

const NAV_LINKS = [
  { name: "Services", href: "#services" },
  { name: "Industries", href: "#industries" },
  { name: "Case Studies", href: "#case-studies" },
  { name: "About", href: "#about" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "glass-header py-3" : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-blue-400 flex items-center justify-center">
                <span className="text-white font-bold text-xl">X</span>
              </div>
              <span className="font-bold tracking-tight text-xl">NexusEng</span>
            </a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
            
            <div className="flex gap-4 items-center">
              <ThemeToggle />
              <a
                href="#contact"
                className="px-5 py-2 text-sm font-medium rounded-full bg-foreground text-background dark:bg-primary dark:text-primary-foreground hover:opacity-90 transition-opacity"
              >
                Talk to Expert
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <ThemeToggle />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-700 dark:text-slate-300"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass border-t border-white/10 mt-3 absolute w-full">
          <div className="px-4 pt-2 pb-6 space-y-1 shadow-xl">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-4 text-base font-medium text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 px-3">
              <a
                href="#contact"
                className="block text-center w-full px-5 py-3 text-base font-medium rounded-full bg-primary text-white hover:bg-blue-600 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Talk to Expert
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
