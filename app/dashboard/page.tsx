'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { StatCard } from '@/components/stat-card';
import { AnimatedCard } from '@/components/animated-card';
import { Calendar, Plus, TrendingUp, Book } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const studyData = [
  { day: 'Mon', hours: 2.5 },
  { day: 'Tue', hours: 3.2 },
  { day: 'Wed', hours: 4.1 },
  { day: 'Thu', hours: 3.8 },
  { day: 'Fri', hours: 5.2 },
  { day: 'Sat', hours: 4.5 },
  { day: 'Sun', hours: 2.8 },
];

const streakData = [
  { week: 'W1', days: 5 },
  { week: 'W2', days: 7 },
  { week: 'W3', days: 6 },
  { week: 'W4', days: 7 },
];

const upcomingTasks = [
  { id: 1, title: 'Math Midterm', due: 'Tomorrow', priority: 'high' },
  { id: 2, title: 'Biology Essay', due: 'In 3 days', priority: 'medium' },
  { id: 3, title: 'History Reading', due: 'In 5 days', priority: 'low' },
];

const recentNotes = [
  { id: 1, title: 'Calculus - Derivatives', subject: 'Math', date: '2 hours ago' },
  { id: 2, title: 'Cell Biology Notes', subject: 'Biology', date: '1 day ago' },
  { id: 3, title: 'World War II Timeline', subject: 'History', date: '2 days ago' },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        <StatCard number="7" label="Day Study Streak" delay={0} />
        <StatCard number="24.5" label="Study Hours This Week" delay={0.1} />
        <StatCard number="12" label="Tasks This Week" delay={0.2} />
        <StatCard number="95%" label="Completion Rate" delay={0.3} />
      </motion.div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Study Hours Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-6 dark:bg-white/5"
        >
          <h3 className="text-lg font-semibold text-foreground mb-6">Weekly Study Hours</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={studyData}>
              <defs>
                <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="rgb(59, 130, 246)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="rgb(59, 130, 246)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="day" stroke="rgba(255,255,255,0.5)" />
              <YAxis stroke="rgba(255,255,255,0.5)" />
              <Tooltip contentStyle={{ backgroundColor: 'rgba(15,23,42,0.8)', border: 'none', borderRadius: '8px' }} />
              <Area
                type="monotone"
                dataKey="hours"
                stroke="rgb(59, 130, 246)"
                fillOpacity={1}
                fill="url(#colorHours)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Study Streak Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-6 dark:bg-white/5"
        >
          <h3 className="text-lg font-semibold text-foreground mb-6">Study Streaks</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={streakData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="week" stroke="rgba(255,255,255,0.5)" />
              <YAxis stroke="rgba(255,255,255,0.5)" />
              <Tooltip contentStyle={{ backgroundColor: 'rgba(15,23,42,0.8)', border: 'none', borderRadius: '8px' }} />
              <Line
                type="monotone"
                dataKey="days"
                stroke="rgb(168, 85, 247)"
                strokeWidth={2}
                dot={{ fill: 'rgb(168, 85, 247)', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Upcoming Tasks & Recent Notes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Tasks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-6 dark:bg-white/5"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Upcoming Tasks
            </h3>
            <Button size="sm" variant="outline" className="gap-1">
              <Plus className="w-4 h-4" />
              Add
            </Button>
          </div>

          <div className="space-y-3">
            {upcomingTasks.map((task, i) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center justify-between p-3 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition"
              >
                <div className="flex items-center gap-3">
                  <input type="checkbox" className="rounded border-white/20" />
                  <div>
                    <p className="font-medium text-foreground text-sm">{task.title}</p>
                    <p className="text-xs text-muted-foreground">{task.due}</p>
                  </div>
                </div>
                <div
                  className={`px-2 py-1 rounded text-xs font-medium ${
                    task.priority === 'high'
                      ? 'bg-red-500/20 text-red-300'
                      : task.priority === 'medium'
                      ? 'bg-yellow-500/20 text-yellow-300'
                      : 'bg-green-500/20 text-green-300'
                  }`}
                >
                  {task.priority}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Notes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-6 dark:bg-white/5"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Book className="w-5 h-5" />
              Recent Notes
            </h3>
            <Button size="sm" variant="outline" className="gap-1">
              <Plus className="w-4 h-4" />
              New
            </Button>
          </div>

          <div className="space-y-3">
            {recentNotes.map((note, i) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-3 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition cursor-pointer"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-foreground text-sm">{note.title}</p>
                    <p className="text-xs text-muted-foreground">{note.subject}</p>
                  </div>
                  <p className="text-xs text-muted-foreground whitespace-nowrap ml-2">{note.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-white/20 bg-gradient-to-r from-blue-500/10 via-transparent to-purple-500/10 dark:from-blue-500/5 dark:to-purple-500/5 backdrop-blur-md p-8"
      >
        <h3 className="text-lg font-semibold text-foreground mb-6">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Button className="bg-blue-600 hover:bg-blue-700 h-12 gap-2">
            <Plus className="w-4 h-4" />
            New Task
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 h-12 gap-2">
            <Plus className="w-4 h-4" />
            New Note
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 h-12 gap-2">
            <TrendingUp className="w-4 h-4" />
            View Stats
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 h-12 gap-2">
            <MessageSquare className="w-4 h-4" />
            AI Help
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

// Import MessageSquare
import { MessageSquare } from 'lucide-react';
