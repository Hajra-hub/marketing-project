'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { HeroSection } from '@/components/hero-section';
import { AnimatedCard } from '@/components/animated-card';
import { ArrowRight, Users, Target, Lightbulb } from 'lucide-react';

const teamMembers = [
  { name: 'Sarah Chen', role: 'Co-Founder & CEO', emoji: '👩‍💼' },
  { name: 'Marcus Johnson', role: 'Co-Founder & CTO', emoji: '👨‍💻' },
  { name: 'Emma Wilson', role: 'Head of Product', emoji: '👩‍🎨' },
  { name: 'Alex Rodriguez', role: 'Lead Designer', emoji: '🎨' },
];

const values = [
  {
    icon: <Target className="w-6 h-6" />,
    title: 'Student-Centric',
    description: 'Every decision we make is focused on helping students succeed academically.',
  },
  {
    icon: <Lightbulb className="w-6 h-6" />,
    title: 'Innovation',
    description: 'We continuously improve our platform with cutting-edge AI and design.',
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Community',
    description: 'We believe in the power of collaborative learning and peer support.',
  },
];

export default function About() {
  return (
    <main className="overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full backdrop-blur-sm border-b border-white/10 bg-background/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold text-gradient"
            >
              StudyFlow
            </motion.div>
          </Link>
          <Link href="/">
            <Button variant="outline" size="sm">
              Back to Home
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <HeroSection
        title="About StudyFlow"
        subtitle="We&apos;re on a mission to revolutionize how students learn and achieve their academic goals through intelligent technology and community support."
        className="mt-20"
      />

      {/* Mission Section */}
      <section className="px-4 py-24 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Our Mission</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe every student deserves access to tools that help them study smarter, not harder.
              StudyFlow combines intelligent scheduling, personalized learning paths, and AI-powered assistance
              to help students of all levels achieve academic excellence. Our platform adapts to individual learning
              styles, making education more accessible and effective for everyone.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="px-4 py-24 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Values</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <AnimatedCard key={i} delay={i * 0.1} className="text-center">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mx-auto mb-4 text-white">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="px-4 py-24 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Meet Our Team</h2>
            <p className="text-lg text-muted-foreground">
              Passionate educators and technologists working to transform education
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-6 dark:bg-white/5 text-center"
              >
                <div className="text-5xl mb-4">{member.emoji}</div>
                <p className="font-semibold text-foreground mb-1">{member.name}</p>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-4 py-24 relative">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-3 gap-4 md:gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-gradient mb-2">50K+</div>
              <p className="text-muted-foreground">Active Students</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-gradient mb-2">4.9/5</div>
              <p className="text-muted-foreground">App Rating</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-gradient mb-2">180K+</div>
              <p className="text-muted-foreground">Hours Studied</p>
            </motion.div>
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
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Ready to Join Us?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Become part of the StudyFlow community and start your learning transformation today.
            </p>
            <Link href="/signup">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 gap-2">
                Get Started Free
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
