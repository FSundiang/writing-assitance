'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 md:pt-0 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl opacity-50" />
      </div>

      {/* Grid Background */}
      <div className="absolute inset-0 -z-10 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-foreground">AI-Powered Writing Assistant</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-bold text-balance mb-6 leading-tight">
          Transform Your <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Writing</span> in Seconds
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-foreground/70 text-balance mb-8 max-w-2xl mx-auto">
          Elevate your content with AI-powered writing assistance. Perfect for blogs, emails, social media, and more. Say goodbye to writer&apos;s block.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center mb-12">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 rounded-lg px-8"
          >
            Start Writing Now
            <ArrowRight className="w-5 h-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary/30 text-foreground hover:bg-primary/10 rounded-lg px-8"
          >
            Watch Demo
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 md:gap-8 pt-12 border-t border-border/50">
          <div>
            <p className="text-2xl md:text-3xl font-bold text-primary">50K+</p>
            <p className="text-sm text-foreground/60">Active Users</p>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-bold text-primary">10M+</p>
            <p className="text-sm text-foreground/60">Words Generated</p>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-bold text-primary">99%</p>
            <p className="text-sm text-foreground/60">Satisfaction Rate</p>
          </div>
        </div>
      </div>
    </section>
  );
}
