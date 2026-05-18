'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, Sparkles, Loader2 } from 'lucide-react';
import { useState } from 'react';

const suggestedQuestions = [
  'Explain photosynthesis',
  'Help me understand derivatives',
  'Summarize World War II',
  'Check my essay for grammar',
];

const chatHistory = [
  {
    role: 'user',
    content: 'What is photosynthesis?',
  },
  {
    role: 'assistant',
    content: 'Photosynthesis is the process by which plants, algae, and some bacteria convert light energy (usually from the sun) into chemical energy stored in glucose molecules. This process occurs primarily in the chloroplasts of plant cells and consists of two main stages: the light-dependent reactions and the light-independent reactions (Calvin cycle).',
  },
  {
    role: 'user',
    content: 'Can you explain the light-dependent reactions?',
  },
  {
    role: 'assistant',
    content: 'The light-dependent reactions occur in the thylakoid membranes of chloroplasts and require light energy. Here\'s what happens:\n\n1. Photons of light are absorbed by chlorophyll and other pigments\n2. This energy excites electrons in the photosystem II complex\n3. Water molecules are split, releasing oxygen as a byproduct\n4. The released electrons move through an electron transport chain\n5. This process pumps protons into the thylakoid lumen\n6. The resulting proton gradient drives ATP synthase\n7. NADP+ is reduced to NADPH\n8. The end products are ATP and NADPH, which are used in the Calvin cycle',
  },
];

export default function Assistant() {
  const [messages, setMessages] = useState(chatHistory);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    // Add user message
    setMessages([...messages, { role: 'user', content: input }]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setMessages((prev) => [
      ...prev,
      {
        role: 'assistant',
        content: 'This is a simulated AI response. In a real application, this would connect to an AI service to provide intelligent tutoring assistance.',
      },
    ]);
    setIsLoading(false);
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-yellow-500" />
          AI Study Assistant
        </h1>
        <p className="text-muted-foreground mt-1">Get instant help with your studies</p>
      </motion.div>

      {/* Chat Area */}
      <div className="flex-1 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md dark:bg-white/5 flex flex-col overflow-hidden">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-center h-full"
            >
              <div className="text-center">
                <Sparkles className="w-16 h-16 text-blue-500 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-semibold text-foreground mb-2">Ask me anything!</p>
                <p className="text-muted-foreground">I&apos;m here to help you learn</p>
              </div>
            </motion.div>
          ) : (
            messages.map((message, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-2xl rounded-lg p-4 ${
                    message.role === 'user'
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                      : 'bg-white/10 border border-white/20 text-foreground'
                  }`}
                >
                  <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
                </div>
              </motion.div>
            ))
          )}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="bg-white/10 border border-white/20 rounded-lg p-4 flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
                <p className="text-sm text-muted-foreground">Thinking...</p>
              </div>
            </motion.div>
          )}
        </div>

        {/* Suggested Questions */}
        {messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-t border-white/10 p-6"
          >
            <p className="text-sm text-muted-foreground mb-4">Suggested questions:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {suggestedQuestions.map((question, i) => (
                <button
                  key={i}
                  onClick={() => setInput(question)}
                  className="text-left p-3 rounded-lg border border-white/20 bg-white/5 hover:bg-white/10 transition text-sm text-foreground hover:text-blue-400"
                >
                  {question}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Input Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="border-t border-white/10 p-6"
        >
          <div className="flex gap-3">
            <Input
              type="text"
              placeholder="Ask me anything about your studies..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              disabled={isLoading}
              className="bg-white/5 border-white/20"
            />
            <Button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 gap-2 px-6"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Send</span>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
