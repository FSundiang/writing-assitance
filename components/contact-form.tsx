'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitted(true);

    // Reset after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section id="contact" className="py-20 px-6 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
          Get in Touch
        </h2>
        <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
          Have questions? Our team is here to help you get started with the best writing assistant.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Contact Info */}
        <div className="space-y-6">
          {/* Email */}
          <div className="flex gap-4">
            <div className="p-3 rounded-lg bg-primary/20">
              <Mail className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">Email</h3>
              <p className="text-foreground/70 text-sm">support@writeai.com</p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex gap-4">
            <div className="p-3 rounded-lg bg-primary/20">
              <Phone className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">Phone</h3>
              <p className="text-foreground/70 text-sm">+1 (555) 123-4567</p>
            </div>
          </div>

          {/* Location */}
          <div className="flex gap-4">
            <div className="p-3 rounded-lg bg-primary/20">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">Address</h3>
              <p className="text-foreground/70 text-sm">San Francisco, CA 94105</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="pt-4 border-t border-border/50">
            <h3 className="font-semibold text-foreground mb-3">Follow Us</h3>
            <div className="flex gap-3">
              {['Twitter', 'LinkedIn', 'GitHub'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="px-3 py-2 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition-colors text-sm font-medium"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="md:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name and Email Row */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Full Name
                </label>
                <Input
                  type="text"
                  placeholder="John Doe"
                  required
                  className="bg-card/50 border-border/50 text-foreground placeholder:text-foreground/50 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="john@example.com"
                  required
                  className="bg-card/50 border-border/50 text-foreground placeholder:text-foreground/50 rounded-lg"
                />
              </div>
            </div>

            {/* Company and Subject Row */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Company
                </label>
                <Input
                  type="text"
                  placeholder="Your Company"
                  className="bg-card/50 border-border/50 text-foreground placeholder:text-foreground/50 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Subject
                </label>
                <Input
                  type="text"
                  placeholder="How can we help?"
                  required
                  className="bg-card/50 border-border/50 text-foreground placeholder:text-foreground/50 rounded-lg"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Message
              </label>
              <Textarea
                placeholder="Tell us more about your inquiry..."
                rows={5}
                required
                className="bg-card/50 border-border/50 text-foreground placeholder:text-foreground/50 rounded-lg resize-none"
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isSubmitting || submitted}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground gap-2 rounded-lg py-2"
            >
              {submitted ? (
                'Message Sent!'
              ) : isSubmitting ? (
                'Sending...'
              ) : (
                <>
                  Send Message
                  <Send className="w-4 h-4" />
                </>
              )}
            </Button>

            {/* Success Message */}
            {submitted && (
              <div className="p-4 bg-primary/20 border border-primary/30 rounded-lg text-center">
                <p className="text-primary font-medium">
                  Thank you! We&apos;ll get back to you soon.
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
