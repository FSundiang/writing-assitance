'use client';

import { Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const plans = [
  {
    name: 'Starter',
    description: 'Perfect for individuals',
    price: 9,
    features: [
      'Up to 10,000 words/month',
      'Basic templates',
      'Email support',
      'Single user account',
      'Standard AI models',
    ],
    highlighted: false,
  },
  {
    name: 'Professional',
    description: 'For growing creators',
    price: 29,
    features: [
      'Up to 100,000 words/month',
      'Advanced templates',
      'Priority email support',
      'Up to 5 team members',
      'Advanced AI models',
      'API access',
      'Custom tone profiles',
    ],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    description: 'For large organizations',
    price: 99,
    features: [
      'Unlimited words',
      'Custom templates',
      '24/7 phone support',
      'Unlimited team members',
      'Latest AI models',
      'Full API access',
      'White-label options',
      'Custom integrations',
    ],
    highlighted: false,
  },
];

export function PricingSection() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
          Simple, Transparent Pricing
        </h2>
        <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
          Choose the perfect plan for your writing needs. All plans include a 14-day free trial.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {plans.map((plan, index) => (
          <Card
            key={index}
            className={`relative border transition-all duration-300 ${
              plan.highlighted
                ? 'border-primary/50 bg-gradient-to-b from-primary/20 to-card/50 scale-105'
                : 'border-border/50 bg-card/50 hover:border-primary/30'
            }`}
          >
            {plan.highlighted && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <div className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Most Popular
                </div>
              </div>
            )}

            <CardHeader>
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>

              {/* Price */}
              <div className="mt-4">
                <span className="text-4xl font-bold text-foreground">${plan.price}</span>
                <span className="text-foreground/60">/month</span>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* CTA Button */}
              <Button
                className={`w-full rounded-lg ${
                  plan.highlighted
                    ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
                    : 'border border-primary/30 text-foreground hover:bg-primary/10'
                }`}
                variant={plan.highlighted ? 'default' : 'outline'}
              >
                Get Started
              </Button>

              {/* Features */}
              <div className="space-y-3">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground/80">{feature}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Additional Info */}
      <div className="text-center space-y-4">
        <p className="text-foreground/70">
          All plans include access to our AI writing tools and community support.
        </p>
        <p className="text-sm text-foreground/60">
          Questions? <a href="#contact" className="text-primary hover:underline">Contact our sales team</a>
        </p>
      </div>
    </section>
  );
}
