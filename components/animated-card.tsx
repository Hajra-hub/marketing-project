'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AnimatedCardProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  hover?: boolean;
}

export function AnimatedCard({
  children,
  delay = 0,
  className,
  hover = true,
}: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      whileHover={hover ? { y: -8 } : {}}
      className={cn(
        'rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-6 dark:bg-white/5',
        className
      )}
    >
      {children}
    </motion.div>
  );
}
