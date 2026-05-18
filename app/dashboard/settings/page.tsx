'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Bell, Lock, Palette, LogOut, Save } from 'lucide-react';
import { useState } from 'react';

export default function Settings() {
  const [settings, setSettings] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    notifications: true,
    darkMode: true,
    weeklyDigest: true,
    aiSuggestions: true,
  });

  const [hasChanges, setHasChanges] = useState(false);

  const handleChange = (field: string, value: any) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };

  const handleSave = () => {
    setHasChanges(false);
    // Simulate save
  };

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account and preferences</p>
      </motion.div>

      {/* Profile Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-6 dark:bg-white/5"
      >
        <h2 className="text-lg font-semibold text-foreground mb-6">Profile</h2>

        <div className="space-y-6">
          <div className="flex items-center gap-6 pb-6 border-b border-white/10">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600" />
            <div>
              <p className="font-medium text-foreground mb-2">{settings.name}</p>
              <Button variant="outline" size="sm">
                Change Avatar
              </Button>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Full Name</label>
            <Input
              type="text"
              value={settings.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className="mt-2 bg-white/5 border-white/20"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground">Email Address</label>
            <Input
              type="email"
              value={settings.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className="mt-2 bg-white/5 border-white/20"
            />
          </div>
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-6 dark:bg-white/5"
      >
        <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
          <Bell className="w-5 h-5" />
          Notifications
        </h2>

        <div className="space-y-4">
          {[
            { key: 'notifications', label: 'Email Notifications', desc: 'Get notified about important updates' },
            { key: 'weeklyDigest', label: 'Weekly Digest', desc: 'Receive a summary of your progress' },
            { key: 'aiSuggestions', label: 'AI Suggestions', desc: 'Get personalized study recommendations' },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between p-4 rounded-lg border border-white/10 bg-white/5">
              <div>
                <p className="font-medium text-foreground">{item.label}</p>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
              <input
                type="checkbox"
                checked={settings[item.key as keyof typeof settings] as boolean}
                onChange={(e) => handleChange(item.key, e.target.checked)}
                className="rounded border-white/20 bg-white/5 w-5 h-5 cursor-pointer"
              />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Appearance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-6 dark:bg-white/5"
      >
        <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
          <Palette className="w-5 h-5" />
          Appearance
        </h2>

        <div className="space-y-4">
          <div className="flex gap-4">
            {['Light', 'Dark', 'Auto'].map((theme) => (
              <button
                key={theme}
                className={`flex-1 py-3 px-4 rounded-lg border transition ${
                  settings.darkMode ? 'border-white/20 bg-white/5' : 'border-blue-500/50 bg-blue-500/20'
                }`}
              >
                {theme}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Security */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-6 dark:bg-white/5"
      >
        <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
          <Lock className="w-5 h-5" />
          Security
        </h2>

        <div className="space-y-3">
          <Button variant="outline" className="w-full justify-start">
            Change Password
          </Button>
          <Button variant="outline" className="w-full justify-start">
            Two-Factor Authentication
          </Button>
          <Button variant="outline" className="w-full justify-start">
            Connected Apps
          </Button>
        </div>
      </motion.div>

      {/* Danger Zone */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-red-500/20 bg-red-500/5 backdrop-blur-md p-6 dark:bg-red-500/2"
      >
        <h2 className="text-lg font-semibold text-red-400 mb-4">Danger Zone</h2>
        <p className="text-muted-foreground text-sm mb-4">
          These actions are permanent and cannot be undone.
        </p>
        <div className="space-y-2">
          <Button variant="outline" className="w-full border-red-500/30 hover:bg-red-500/10">
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out All Devices
          </Button>
          <Button
            variant="outline"
            className="w-full border-red-500/50 text-red-400 hover:bg-red-500/20"
          >
            Delete Account
          </Button>
        </div>
      </motion.div>

      {/* Save Button */}
      {hasChanges && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="sticky bottom-6 flex gap-3 justify-end"
        >
          <Button variant="outline">Cancel</Button>
          <Button
            onClick={handleSave}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 gap-2"
          >
            <Save className="w-4 h-4" />
            Save Changes
          </Button>
        </motion.div>
      )}
    </div>
  );
}
