import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, User, Bot, Loader2, Globe, Sparkles, Trash2 } from "lucide-react";
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from "react-markdown";
import { cn } from "../lib/utils";

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      role: "bot",
      content: "Hello! I'm your AI Farming Assistant. How can I help you with your crops, sensors, or farming techniques today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = {
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: "You are an expert AI Farming Assistant. You provide practical, scientific, and helpful advice to farmers about crop management, soil health, irrigation, pest control, and smart farming technology. You support multiple languages and always aim to be clear and encouraging.",
        },
      });

      const response = await chat.sendMessage({ message: input });
      
      const botMessage = {
        role: "bot",
        content: response.text,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error("Chat error:", err);
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          content: "I'm sorry, I encountered an error. Please try again in a moment.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        role: "bot",
        content: "Hello! I'm your AI Farming Assistant. How can I help you with your crops, sensors, or farming techniques today?",
        timestamp: new Date(),
      },
    ]);
  };

  return (
    <div className="h-[calc(100vh-160px)] flex flex-col bg-white rounded-[40px] shadow-sm border border-slate-100 overflow-hidden">
      {/* Chat Header */}
      <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-green-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-600/20">
            <Bot className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              Farmer Assistant
              <Sparkles className="w-4 h-4 text-green-500" />
            </h2>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Online • Multilingual Support</span>
            </div>
          </div>
        </div>
        <button 
          onClick={clearChat}
          className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
          title="Clear Chat"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={cn(
                "flex items-start gap-4 max-w-[80%]",
                msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm",
                msg.role === "user" ? "bg-slate-900" : "bg-green-100"
              )}>
                {msg.role === "user" ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-green-600" />}
              </div>
              <div className={cn(
                "p-5 rounded-[24px] shadow-sm",
                msg.role === "user" 
                  ? "bg-slate-900 text-white rounded-tr-none" 
                  : "bg-slate-50 text-slate-800 rounded-tl-none border border-slate-100"
              )}>
                <div className="prose prose-slate max-w-none prose-sm prose-invert">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
                <p className={cn(
                  "text-[10px] mt-2 font-bold opacity-50",
                  msg.role === "user" ? "text-right" : "text-left"
                )}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3 text-slate-400 font-bold text-sm ml-14"
          >
            <Loader2 className="w-4 h-4 animate-spin" />
            Assistant is thinking...
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-6 border-t border-slate-100 bg-slate-50/50">
        <form onSubmit={handleSend} className="relative flex items-center gap-4">
          <div className="relative flex-1 group">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about crops, soil, or weather..."
              className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-6 pr-14 focus:ring-4 focus:ring-green-500/10 focus:border-green-600 outline-none transition-all text-slate-900 font-medium shadow-sm"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
               <Globe className="w-5 h-5 text-slate-300 group-focus-within:text-green-500 transition-colors" />
            </div>
          </div>
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="bg-green-600 text-white p-4 rounded-2xl shadow-lg shadow-green-600/20 hover:bg-green-700 transition-all active:scale-[0.95] disabled:opacity-50 disabled:scale-100"
          >
            <Send className="w-6 h-6" />
          </button>
        </form>
        <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-4">
          Powered by Gemini AI • Multilingual Support Enabled
        </p>
      </div>
    </div>
  );
};

export default Chatbot;
