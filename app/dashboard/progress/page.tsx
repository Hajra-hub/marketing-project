'use client';

import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Trophy, Flame, Award } from 'lucide-react';
import { StatCard } from '@/components/stat-card';

const monthlyData = [
  { month: 'Jan', hours: 12, tasks: 18 },
  { month: 'Feb', hours: 15, tasks: 22 },
  { month: 'Mar', hours: 20, tasks: 28 },
  { month: 'Apr', hours: 18, tasks: 25 },
  { month: 'May', hours: 24, tasks: 32 },
];

const subjectProgress = [
  { name: 'Mathematics', value: 85, color: '#3B82F6' },
  { name: 'Biology', value: 72, color: '#10B981' },
  { name: 'History', value: 78, color: '#F59E0B' },
  { name: 'English', value: 88, color: '#8B5CF6' },
];

const badges = [
  { icon: '🔥', label: 'Streak Master', desc: '7 day streak' },
  { icon: '⭐', label: 'All-Star', desc: '100 hours studied' },
  { icon: '🎯', label: 'Goal Getter', desc: '50 tasks completed' },
  { icon: '📚', label: 'Scholar', desc: '25 notes created' },
];

export default function Progress() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-foreground">Progress Dashboard</h1>
        <p className="text-muted-foreground mt-1">Track your learning journey</p>
      </motion.div>

      {/* Key Metrics */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <StatCard number="37" label="Total Study Hours" delay={0} />
        <StatCard number="7" label="Day Streak" delay={0.1} />
        <StatCard number="125" label="Tasks Completed" delay={0.2} />
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-6 dark:bg-white/5"
        >
          <h3 className="text-lg font-semibold text-foreground mb-6">Monthly Activity</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
              <YAxis stroke="rgba(255,255,255,0.5)" />
              <Tooltip contentStyle={{ backgroundColor: 'rgba(15,23,42,0.8)', border: 'none', borderRadius: '8px' }} />
              <Legend />
              <Bar dataKey="hours" fill="rgb(59, 130, 246)" radius={[8, 8, 0, 0]} />
              <Bar dataKey="tasks" fill="rgb(168, 85, 247)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Subject Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-6 dark:bg-white/5"
        >
          <h3 className="text-lg font-semibold text-foreground mb-6">Subject Mastery</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={subjectProgress}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {subjectProgress.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: 'rgba(15,23,42,0.8)', border: 'none', borderRadius: '8px' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-6 space-y-2">
            {subjectProgress.map((subject, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: subject.color }} />
                  <span className="text-muted-foreground">{subject.name}</span>
                </div>
                <span className="font-semibold text-foreground">{subject.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-6 dark:bg-white/5"
      >
        <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
          <Trophy className="w-5 h-5" />
          Achievements
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {badges.map((badge, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="rounded-lg border border-white/20 bg-white/5 p-4 text-center hover:bg-white/10 transition"
            >
              <div className="text-4xl mb-2">{badge.icon}</div>
              <p className="font-semibold text-foreground text-sm">{badge.label}</p>
              <p className="text-xs text-muted-foreground mt-1">{badge.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Learning Goals */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-6 dark:bg-white/5"
      >
        <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
          <Flame className="w-5 h-5 text-orange-500" />
          Goal Progress
        </h3>
        <div className="space-y-4">
          {[
            { label: 'Complete 100 Study Hours', current: 37, total: 100 },
            { label: 'Read 15 Books', current: 7, total: 15 },
            { label: 'Get 90% Grades', current: 82, total: 100 },
          ].map((goal, i) => (
            <div key={i}>
              <div className="flex justify-between items-center mb-2">
                <p className="font-medium text-foreground">{goal.label}</p>
                <p className="text-sm text-muted-foreground">{goal.current}/{goal.total}</p>
              </div>
              <div className="w-full bg-white/10 rounded-full h-3 border border-white/20">
                <div
                  className="bg-gradient-to-r from-blue-600 to-purple-600 h-3 rounded-full transition-all"
                  style={{ width: `${(goal.current / goal.total) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
