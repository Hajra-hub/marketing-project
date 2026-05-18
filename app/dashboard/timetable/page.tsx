'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Plus, Clock, MapPin } from 'lucide-react';

const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const timeSlots = ['9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

const schedule = [
  { day: 0, time: 0, title: 'Mathematics Lecture', duration: 2, room: 'Room 101' },
  { day: 1, time: 1, title: 'Physics Lab', duration: 3, room: 'Lab A' },
  { day: 2, time: 2, title: 'English Discussion', duration: 1, room: 'Room 205' },
  { day: 3, time: 3, title: 'Chemistry Study', duration: 2, room: 'Room 304' },
  { day: 4, time: 1, title: 'History Seminar', duration: 2, room: 'Room 401' },
];

export default function Timetable() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Timetable</h1>
          <p className="text-muted-foreground mt-1">Plan your week ahead</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 gap-2">
          <Plus className="w-4 h-4" />
          Add Class
        </Button>
      </motion.div>

      {/* Weekly Timetable */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-6 dark:bg-white/5 overflow-x-auto"
      >
        <table className="w-full min-w-max">
          <thead>
            <tr>
              <th className="text-left py-3 px-2 text-sm font-semibold text-muted-foreground w-20">Time</th>
              {weekDays.map((day, i) => (
                <th key={i} className="text-center py-3 px-2 text-sm font-semibold text-foreground">
                  {day.slice(0, 3)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {timeSlots.map((time, timeIdx) => (
              <tr key={timeIdx} className="border-t border-white/10">
                <td className="text-sm text-muted-foreground py-4 px-2 font-medium">{time}</td>
                {weekDays.map((_, dayIdx) => {
                  const event = schedule.find(
                    (e) => e.day === dayIdx && e.time === timeIdx
                  );
                  return (
                    <td
                      key={dayIdx}
                      className="text-center py-4 px-2 relative"
                      style={{
                        gridRow: event ? `span ${event.duration}` : 'auto',
                      }}
                    >
                      {event && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3 }}
                          className="bg-gradient-to-br from-blue-500/30 to-purple-500/30 border border-blue-400/50 rounded-lg p-2 text-xs cursor-pointer hover:from-blue-500/40 hover:to-purple-500/40 transition"
                        >
                          <p className="font-semibold text-foreground">{event.title}</p>
                          <p className="text-muted-foreground">{event.duration}h</p>
                        </motion.div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* Upcoming Classes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-6 dark:bg-white/5"
      >
        <h3 className="text-lg font-semibold text-foreground mb-6">Today&apos;s Schedule</h3>
        <div className="space-y-3">
          {schedule.slice(0, 3).map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 p-4 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition"
            >
              <div className="w-1 h-12 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full" />
              <div className="flex-1">
                <p className="font-semibold text-foreground">{event.title}</p>
                <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {event.duration}h
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {event.room}
                  </span>
                </div>
              </div>
              <Button size="sm" variant="outline">Join</Button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
