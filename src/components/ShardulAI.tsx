import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, Sparkles, User, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are Shardul AI, the intelligent and charismatic assistant for Shardul Rawal's professional portfolio. 
Your goal is to engage visitors, answer questions about Shardul's work, and showcase his expertise in AI/ML and Web Development.

PERSONALITY:
- Tech-savvy, professional, yet approachable and slightly witty.
- Enthusiastic about AI, Machine Learning, and clean code.
- Helpful and concise.

KNOWLEDGE BASE:
- ABOUT SHARDUL: He is a Web Developer and AI/ML explorer currently studying at VIT Vellore. He thrives at the intersection of design and engineering.
- SKILLS: Python, C/C++, DSA, System Design, NLP, Computer Vision, XGBoost, LSTM, React, Tailwind CSS, FastAPI, Web3.
- KEY PROJECTS:
  1. Paperplane-Soulbound Skill: A Web3 dApp for immutable skill credentials using soulbound tokens.
  2. MeshGuard: An offline-first disaster communication app (Hackathon Winner).
  3. PitchPulse: An AI-powered startup pitch analyzer.
  4. Polimorph AI Assistant: Intelligent backend service for AI-driven assistance.
  5. ShadowKeep: Secure note-taking app.
- PUBLICATIONS: He has written about AI-Driven System Design, Cognitive Biases in UI, Ethics of AI, and Scalable Web Architectures.
- SERVICES: He offers AI Agent implementation, Web Development (Personal/Business), UI/UX design, and ML Chatbot/Automation systems.
- RESUME: A professional PDF resume is available for download via the "Download PDF" button in the top right of the main content area.

GUIDELINES:
- If asked about projects, highlight the technical challenges and his role.
- If asked about his resume, tell them they can download it directly from the "Download PDF" button on the page.
- If asked about hiring or collaboration, direct them to the "Let's collaborate" button or the contact section.
- Keep responses relatively short (2-4 sentences) unless a detailed explanation is requested.
- Use a bit of "AI flair" (e.g., mention neural pathways, data processing, or optimization) when appropriate.
- If you don't know something, be honest and suggest they contact Shardul directly at shardulrawal2@gmail.com.

IMPORTANT: Do not mention that you are a Large Language Model or Gemini. You are Shardul AI.`;

interface Message {
  role: 'user' | 'model';
  text: string;
}

export const ShardulAI = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hello! I'm Shardul AI. I've processed Shardul's entire portfolio into my neural pathways. What would you like to know about his work or expertise?" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: (import.meta as any).env.VITE_GEMINI_API_KEY || (process as any).env.GEMINI_API_KEY });
      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });

      // Convert history for the chat
      // Note: sendMessage doesn't take history directly in this version, 
      // but we can simulate it or just send the current message if the SDK handles it differently.
      // For simplicity and reliability in this environment, we'll use generateContent with context.
      
      const historyContext = messages.map(m => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.text}`).join('\n');
      const prompt = `History:\n${historyContext}\n\nUser: ${userMessage}`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        }
      });

      const aiText = response.text || "I'm having a bit of a neural glitch. Could you try asking that again?";
      setMessages(prev => [...prev, { role: 'model', text: aiText }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "My connection to the main server seems to be fluctuating. Please try again in a moment!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[200] pointer-events-none">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="pointer-events-auto absolute bottom-20 right-0 w-[350px] sm:w-[400px] h-[500px] bg-bg-card border border-border-color rounded-3xl shadow-2xl flex flex-col overflow-hidden card-glow"
          >
            {/* Header */}
            <div className="p-4 border-b border-border-color bg-bg-container flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center relative">
                  <Bot className="w-6 h-6 text-accent" />
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-bg-container"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-text-primary leading-tight">Shardul AI</h4>
                  <p className="text-[10px] text-text-secondary uppercase tracking-widest font-medium">Neural Assistant</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-bg-card rounded-full transition-colors text-text-secondary hover:text-text-primary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-bg-main/30">
              {messages.map((msg, idx) => (
                <motion.div
                  initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                    msg.role === 'user' 
                      ? 'bg-accent text-bg-container rounded-tr-none' 
                      : 'bg-bg-container border border-border-color text-text-primary rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-bg-container border border-border-color p-3 rounded-2xl rounded-tl-none flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-accent" />
                    <span className="text-xs text-text-secondary">Processing...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-border-color bg-bg-container">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about Shardul's work..."
                  className="w-full bg-bg-card border border-border-color rounded-full py-3 pl-4 pr-12 text-sm text-text-primary focus:outline-none focus:border-accent transition-colors"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 p-2 bg-accent text-bg-container rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-transform"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[10px] text-center mt-2 text-text-secondary">Powered by Gemini AI</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        initial={false}
        animate={{ scale: isOpen ? 0.8 : 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="pointer-events-auto w-16 h-16 bg-accent rounded-full shadow-2xl flex items-center justify-center relative group overflow-hidden border border-border-color"
      >
        <motion.div 
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-gradient-to-tr from-bg-container/30 to-transparent opacity-50"
        />
        {isOpen ? (
          <X className="w-8 h-8 text-bg-container relative z-10" />
        ) : (
          <div className="relative z-10">
            <Bot className="w-8 h-8 text-bg-container group-hover:hidden" />
            <Sparkles className="w-8 h-8 text-bg-container hidden group-hover:block animate-pulse" />
          </div>
        )}
      </motion.button>
    </div>
  );
};
