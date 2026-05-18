'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, CheckCircle2, Clock, Flag } from 'lucide-react';
import { useState } from 'react';

const initialTasks = [
  { id: 1, title: 'Complete Math Assignment', subject: 'Math', due: '2024-05-15', priority: 'high', completed: false },
  { id: 2, title: 'Read Chapter 5', subject: 'English', due: '2024-05-16', priority: 'medium', completed: false },
  { id: 3, title: 'Biology Project Presentation', subject: 'Biology', due: '2024-05-17', priority: 'high', completed: false },
  { id: 4, title: 'History Essay Draft', subject: 'History', due: '2024-05-18', priority: 'medium', completed: true },
  { id: 5, title: 'Physics Lab Report', subject: 'Physics', due: '2024-05-19', priority: 'low', completed: false },
];

export default function Tasks() {
  const [tasks, setTasks] = useState(initialTasks);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'pending') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-500/20 text-red-300 border-red-500/30';
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'low':
        return 'bg-green-500/20 text-green-300 border-green-500/30';
      default:
        return '';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-foreground">Tasks</h1>
          <p className="text-muted-foreground mt-1">Stay on top of your deadlines</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 gap-2">
          <Plus className="w-4 h-4" />
          New Task
        </Button>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex gap-3"
      >
        {(['all', 'pending', 'completed'] as const).map((f) => (
          <Button
            key={f}
            variant={filter === f ? 'default' : 'outline'}
            onClick={() => setFilter(f)}
            className={filter === f ? 'bg-gradient-to-r from-blue-600 to-purple-600' : ''}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </Button>
        ))}
      </motion.div>

      {/* Tasks List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="space-y-3"
      >
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task, i) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className={`rounded-lg border p-4 transition ${
                task.completed
                  ? 'border-white/10 bg-white/5 opacity-75'
                  : 'border-white/20 bg-white/10 hover:bg-white/15'
              }`}
            >
              <div className="flex items-center gap-4">
                <button
                  onClick={() => toggleTask(task.id)}
                  className="flex-shrink-0"
                >
                  <div
                    className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition ${
                      task.completed
                        ? 'border-green-500 bg-green-500/20'
                        : 'border-white/30 hover:border-blue-500'
                    }`}
                  >
                    {task.completed && (
                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                    )}
                  </div>
                </button>

                <div className="flex-1">
                  <p
                    className={`font-medium transition ${
                      task.completed
                        ? 'text-muted-foreground line-through'
                        : 'text-foreground'
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{task.subject}</p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      {new Date(task.due).toLocaleDateString()}
                    </span>
                  </div>

                  <div className={`px-3 py-1 rounded-lg text-xs font-medium border ${getPriorityColor(task.priority)} flex items-center gap-1`}>
                    <Flag className="w-3 h-3" />
                    {task.priority}
                  </div>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="p-2 hover:bg-red-500/20 rounded-lg text-red-400 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-muted-foreground">
              {filter === 'all'
                ? 'No tasks yet. Create one to get started!'
                : `No ${filter} tasks.`}
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
