'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { HeroSection } from '@/components/hero-section';
import { FeatureCard } from '@/components/feature-card';
import { StatCard } from '@/components/stat-card';
import { AnimatedCard } from '@/components/animated-card';
import Link from 'next/link';
import {
  BookOpen,
  Calendar,
  BarChart3,
  Zap,
  Users,
  MessageSquare,
  ArrowRight,
  CheckCircle,
  Star,
} from 'lucide-react';

const features = [
  {
    icon: <Calendar className="w-6 h-6" />,
    title: 'Smart Scheduling',
    description: 'AI-powered timetable that adapts to your learning style and priorities',
  },
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: 'Intelligent Notes',
    description: 'Organize and search notes with automatic tagging and summaries',
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: 'Progress Tracking',
    description: 'Visual analytics to monitor your study streaks and achievements',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Quick Actions',
    description: 'One-click task creation and deadline management',
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Study Groups',
    description: 'Collaborate with friends and join study communities',
  },
  {
    icon: <MessageSquare className="w-6 h-6" />,
    title: 'AI Assistant',
    description: 'Get instant help with explanations and study tips',
  },
];

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'University Student',
    content: 'StudyFlow completely transformed how I manage my time. My grades have improved significantly!',
    avatar: '👩‍🎓',
  },
  {
    name: 'Marcus Johnson',
    role: 'High School Senior',
    content: 'The AI assistant helped me understand complex topics way better than textbooks alone.',
    avatar: '👨‍🎓',
  },
  {
    name: 'Emma Wilson',
    role: 'Med School Student',
    content: 'Finally found a study app that keeps up with my demanding schedule. Highly recommended!',
    avatar: '👩‍⚕️',
  },
];

const pricingPlans = [
  {
    name: 'Free',
    price: '0',
    description: 'Get started with essential features',
    features: [
      'Basic timetable',
      '5 notes per month',
      'Progress tracking',
      'Community support',
    ],
  },
  {
    name: 'Pro',
    price: '9.99',
    description: 'Everything you need to excel',
    features: [
      'Advanced AI scheduling',
      'Unlimited notes',
      'Detailed analytics',
      'AI assistant (500 requests/mo)',
      'Priority support',
      'Study groups',
    ],
    popular: true,
  },
  {
    name: 'Premium',
    price: '19.99',
    description: 'Maximum potential unlocked',
    features: [
      'Everything in Pro',
      'Unlimited AI requests',
      'Team collaboration',
      'Custom integrations',
      'Advanced reports',
      'Phone support',
    ],
  },
];

const faqs = [
  {
    question: 'Is my study data secure?',
    answer: 'Yes, we use end-to-end encryption and comply with GDPR and CCPA standards.',
  },
  {
    question: 'Can I use StudyFlow offline?',
    answer: 'Yes, all features work offline and sync automatically when online.',
  },
  {
    question: 'How does the AI assistant work?',
    answer: 'Our AI uses advanced language models to provide personalized study suggestions and explanations.',
  },
  {
    question: 'Can I export my data?',
    answer: 'Absolutely! Export notes, schedules, and analytics in multiple formats.',
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full backdrop-blur-sm border-b border-white/10 bg-background/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold text-gradient"
          >
            StudyFlow
          </motion.div>
          <div className="hidden sm:flex gap-8 items-center">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition">
              Features
            </Link>
            <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition">
              Pricing
            </Link>
            <Link href="#faq" className="text-sm text-muted-foreground hover:text-foreground transition">
              FAQ
            </Link>
            <Link href="/login">
              <Button variant="outline" size="sm">
                Login
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <HeroSection
        title="Master Your Studies with AI"
        subtitle="StudyFlow combines intelligent scheduling, smart notes, and AI assistance to help you achieve academic excellence. Join thousands of students reaching their goals."
        className="mt-20"
      >
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <Link href="/signup">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 gap-2">
              Get Started Free
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Button variant="outline" size="lg">
            Watch Demo
          </Button>
        </div>
      </HeroSection>

      {/* Stats Section */}
      <section className="px-4 py-20 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <StatCard number="50K+" label="Active Students" delay={0} />
            <StatCard number="95%" label="Improved Grades" delay={0.1} />
            <StatCard number="4.9/5" label="App Rating" delay={0.2} />
            <StatCard number="24/7" label="AI Support" delay={0.3} />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-4 py-24 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              Everything You Need to Succeed
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Powerful features designed specifically for modern students
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <FeatureCard
                key={i}
                {...feature}
                delay={i * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="px-4 py-24 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              Loved by Students Worldwide
            </h2>
            <p className="text-lg text-muted-foreground">Join a community of achievers</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <AnimatedCard key={i} delay={i * 0.1}>
                <div className="flex items-center gap-2 mb-4">
                  {[1, 2, 3, 4, 5].map((j) => (
                    <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{testimonial.avatar}</div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="px-4 py-24 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              Simple, Transparent Pricing
            </h2>
            <p className="text-lg text-muted-foreground">Start free, upgrade anytime</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className={`relative rounded-2xl border p-8 ${
                  plan.popular
                    ? 'border-blue-500/50 bg-gradient-to-br from-blue-500/10 to-purple-500/10 dark:from-blue-500/5 dark:to-purple-500/5 ring-2 ring-blue-500/20'
                    : 'border-white/20 bg-white/10 dark:bg-white/5'
                } backdrop-blur-md`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-xs font-semibold text-white">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-6">{plan.description}</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-foreground">${plan.price}</span>
                  {plan.price !== '0' && <span className="text-muted-foreground">/month</span>}
                </div>
                <Button
                  className={`w-full mb-8 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
                      : ''
                  }`}
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  Get Started
                </Button>
                <ul className="space-y-4">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="px-4 py-24 relative">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                viewport={{ once: true }}
                className="rounded-xl border border-white/20 bg-white/10 backdrop-blur-md p-6 dark:bg-white/5"
              >
                <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
                <p className="text-muted-foreground text-sm">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-24 relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/20 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10 dark:from-blue-500/5 dark:to-purple-500/5 backdrop-blur-md p-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              Ready to Transform Your Study Habits?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of students achieving their academic goals with StudyFlow
            </p>
            <Link href="/signup">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 gap-2">
                Start Your Free Trial
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-12 text-center text-muted-foreground text-sm">
          <p>© 2024 StudyFlow. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
