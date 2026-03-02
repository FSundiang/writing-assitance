'use client';

import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';
import Link from 'next/link';

interface NavbarProps {
  onSidebarToggle: () => void;
}

export function Navbar({ onSidebarToggle }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-30 bg-background/80 backdrop-blur-md border-b border-border/30">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="hidden sm:inline">WriteAI</span>
        </Link>

        {/* Center Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
            Services
          </a>
          <a href="#pricing" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
            Pricing
          </a>
          <a href="#contact" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
            Contact
          </a>
        </div>

        {/* CTA Buttons */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            className="text-foreground hover:bg-primary/10 rounded-lg hidden sm:inline-flex"
            size="sm"
          >
            Login
          </Button>
          <Button
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg"
            size="sm"
          >
            Sign Up
          </Button>
        </div>
      </div>
    </nav>
  );
}
