'use client';

import { Zap, BookOpen, Mail, TrendingUp, Code, Users } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const services = [
  {
    icon: BookOpen,
    title: 'Content Creation',
    description: 'Generate engaging blog posts, articles, and long-form content with AI-powered suggestions.',
    features: ['SEO-optimized', 'Multiple formats', 'Tone customization'],
  },
  {
    icon: Mail,
    title: 'Email Marketing',
    description: 'Create compelling email campaigns that convert. From subject lines to full sequences.',
    features: ['A/B testing', 'Templates', 'Analytics ready'],
  },
  {
    icon: TrendingUp,
    title: 'Social Media',
    description: 'Craft viral-worthy social posts optimized for each platform. LinkedIn, Twitter, Instagram & more.',
    features: ['Platform-specific', 'Hashtag suggestions', 'Scheduling'],
  },
  {
    icon: Mail,
    title: 'Copy Writing',
    description: 'High-converting marketing copy for sales pages, ads, and product descriptions.',
    features: ['Persuasive text', 'CTA optimization', 'Brand voice'],
  },
  {
    icon: Code,
    title: 'Documentation',
    description: 'Generate technical documentation, API docs, and code comments automatically.',
    features: ['Multiple languages', 'Code snippets', 'Examples'],
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Work together seamlessly with real-time editing, version control, and team templates.',
    features: ['Real-time sync', 'Comments', 'History tracking'],
  },
];

export function ServicesSection() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
          Powerful Features for Every Use Case
        </h2>
        <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
          From blog posts to marketing campaigns, our AI writing assistant handles it all with precision and creativity.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <Card
              key={index}
              className="border-border/50 bg-card/50 hover:bg-card/80 hover:border-primary/30 transition-all duration-300 group cursor-pointer"
            >
              <CardHeader>
                <div className="mb-4 inline-block p-3 rounded-lg bg-primary/20 group-hover:bg-primary/30 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="text-foreground/70">
                  {service.description}
                </CardDescription>
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 text-xs bg-primary/20 text-primary rounded font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
