import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/40">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/">
          <a className="text-2xl font-bold font-display tracking-tighter flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 12h5l3 8 4-16 3 8h5" />
              </svg>
            </span>
            WebWaves
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection("services")}
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection("process")}
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            Process
          </button>
          <button
            onClick={() => scrollToSection("philosophy")}
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            Philosophy
          </button>
          <Button
            onClick={() => scrollToSection("contact")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full px-6"
          >
            Get in Touch
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-foreground p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden absolute top-20 left-0 right-0 bg-background border-b border-border p-6 flex flex-col gap-4 shadow-2xl"
        >
          <button
            onClick={() => scrollToSection("services")}
            className="text-lg font-medium text-left py-2 border-b border-border/50"
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection("process")}
            className="text-lg font-medium text-left py-2 border-b border-border/50"
          >
            Process
          </button>
          <button
            onClick={() => scrollToSection("philosophy")}
            className="text-lg font-medium text-left py-2 border-b border-border/50"
          >
            Philosophy
          </button>
          <Button
            onClick={() => scrollToSection("contact")}
            className="w-full mt-4"
          >
            Get in Touch
          </Button>
        </motion.div>
      )}
    </nav>
  );
}
