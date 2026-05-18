'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface StatCardProps {
  number: string;
  label: string;
  delay?: number;
  className?: string;
}

export function StatCard({ number, label, delay = 0, className }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className={cn(
        'rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-6 dark:bg-white/5 text-center',
        className
      )}
    >
      <div className="text-3xl font-bold text-gradient">{number}</div>
      <div className="mt-2 text-sm text-muted-foreground">{label}</div>
    </motion.div>
  );
}
