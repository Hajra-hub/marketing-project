'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Search, Tag, Calendar } from 'lucide-react';
import { useState } from 'react';

const notes = [
  {
    id: 1,
    title: 'Calculus - Derivatives',
    subject: 'Mathematics',
    tags: ['calculus', 'derivatives'],
    preview: 'A derivative is a measure of how a function changes...',
    date: '2024-05-10',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    title: 'Cell Structure and Function',
    subject: 'Biology',
    tags: ['cells', 'biology'],
    preview: 'The cell is the basic unit of life. All living organisms...',
    date: '2024-05-09',
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 3,
    title: 'World War II Timeline',
    subject: 'History',
    tags: ['history', 'wwii'],
    preview: 'Important dates in World War II history...',
    date: '2024-05-08',
    color: 'from-amber-500 to-orange-500',
  },
  {
    id: 4,
    title: 'Spanish Verb Conjugation',
    subject: 'Languages',
    tags: ['spanish', 'grammar'],
    preview: 'Regular verb conjugations in present tense...',
    date: '2024-05-07',
    color: 'from-red-500 to-pink-500',
  },
];

export default function Notes() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-foreground">Notes</h1>
          <p className="text-muted-foreground mt-1">Organize your study notes</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 gap-2">
          <Plus className="w-4 h-4" />
          New Note
        </Button>
      </motion.div>

      {/* Search and Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex gap-4"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white/5 border-white/20"
          />
        </div>
        <Button variant="outline">Filter</Button>
      </motion.div>

      {/* Notes Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {notes.map((note, i) => (
          <motion.div
            key={note.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-6 dark:bg-white/5 hover:border-white/30 transition cursor-pointer group"
          >
            {/* Color indicator */}
            <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${note.color} opacity-5 group-hover:opacity-10 transition -z-10`} />

            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${note.color} opacity-80`} />
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {new Date(note.date).toLocaleDateString()}
              </span>
            </div>

            <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{note.title}</h3>
            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{note.preview}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {note.tags.map((tag, j) => (
                <span
                  key={j}
                  className="text-xs px-2 py-1 rounded-full bg-white/10 border border-white/20 text-muted-foreground"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <p className="text-xs text-muted-foreground font-medium">{note.subject}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
