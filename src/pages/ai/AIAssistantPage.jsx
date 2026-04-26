import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot, Send, Sparkles, Code, FileText, Lightbulb,
  Plus, Loader2, ChevronDown, Briefcase, BookOpen,
  Target, Brain, Zap, User
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import api from '../../services/api';

// ── Suggestion categories ────────────────────────────────────────────────────
const SUGGESTIONS = [
  { icon: <Code size={14} />,      category: 'DSA',      text: 'Explain time & space complexity with examples' },
  { icon: <Brain size={14} />,     category: 'DSA',      text: 'How do I approach a DP problem step by step?' },
  { icon: <Target size={14} />,    category: 'Career',   text: 'Give me a 3-month FAANG preparation plan' },
  { icon: <Briefcase size={14} />, category: 'Career',   text: 'How do I negotiate my first salary offer?' },
  { icon: <BookOpen size={14} />,  category: 'Concepts', text: 'Explain system design: Design Twitter' },
  { icon: <FileText size={14} />,  category: 'Concepts', text: 'What should my resume highlight as a fresher?' },
  { icon: <Zap size={14} />,       category: 'DSA',      text: 'Top 10 most asked LeetCode patterns in interviews' },
  { icon: <Lightbulb size={14} />, category: 'Career',   text: 'How do I stand out in campus placements?' },
];

const CATEGORY_COLORS = {
  DSA:      'bg-blue-500/10 text-blue-500 border-blue-500/20',
  Career:   'bg-green-500/10 text-green-500 border-green-500/20',
  Concepts: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
};

// ── Format AI reply (bold **text**, code blocks) ─────────────────────────────
const FormattedMessage = ({ content }) => {
  const lines = content.split('\n');
  return (
    <div className="space-y-1">
      {lines.map((line, i) => {
        if (!line.trim()) return <br key={i} />;
        // Bold: **text**
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p key={i} className="text-sm leading-relaxed">
            {parts.map((part, j) =>
              part.startsWith('**') && part.endsWith('**')
                ? <strong key={j}>{part.slice(2, -2)}</strong>
                : part
            )}
          </p>
        );
      })}
    </div>
  );
};

// ── Single message bubble ────────────────────────────────────────────────────
const MessageBubble = ({ msg, userName, isLatest }) => {
  const isUser = msg.role === 'user';
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
    >
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-black mt-0.5
        ${isUser
          ? 'bg-primary text-primary-content'
          : 'bg-gradient-to-br from-primary to-secondary text-white shadow-md'}`}
      >
        {isUser
          ? (userName?.slice(0, 2).toUpperCase() || 'ME')
          : <Bot size={16} />}
      </div>

      {/* Bubble */}
      <div className={`max-w-[75%] rounded-2xl px-4 py-3 shadow-sm
        ${isUser
          ? 'bg-primary text-primary-content rounded-tr-sm'
          : 'bg-base-100 border border-base-300 rounded-tl-sm'}`}
      >
        {isUser
          ? <p className="text-sm leading-relaxed">{msg.content}</p>
          : <FormattedMessage content={msg.content} />
        }
        <p className={`text-[10px] mt-1.5 ${isUser ? 'opacity-60 text-right' : 'opacity-40'}`}>
          {msg.time}
        </p>
      </div>
    </motion.div>
  );
};

// ── Typing indicator ─────────────────────────────────────────────────────────
const TypingIndicator = () => (
  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3">
    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shrink-0 shadow-md">
      <Bot size={16} className="text-white" />
    </div>
    <div className="bg-base-100 border border-base-300 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
      <div className="flex gap-1.5 items-center h-4">
        {[0, 150, 300].map((delay) => (
          <span
            key={delay}
            className="w-2 h-2 bg-primary rounded-full animate-bounce"
            style={{ animationDelay: `${delay}ms` }}
          />
        ))}
      </div>
    </div>
  </motion.div>
);

// ── Main Page ─────────────────────────────────────────────────────────────────
const AIAssistantPage = () => {
  const { user } = useAuth();
  const firstName = user?.name?.split(' ')[0] || 'there';

  const makeWelcome = () => ({
    role: 'assistant',
    content: `Hey ${firstName}! 👋 I'm your AI Mentor — think of me as your personal placement coach available 24/7.\n\nHere's what I can help you with:\n\n**📚 DSA & Problem Solving** — Arrays, Trees, Graphs, DP, and how to think through problems\n**🏗️ System Design** — Design interviews, scalability, databases, architecture\n**🎯 Career Strategy** — Roadmap for FAANG, resume tips, salary negotiation\n**💡 Concepts** — Any CS topic explained clearly with examples\n**🗣️ Interview Prep** — Mock Q&A, behavioral questions, STAR method\n\nWhat would you like to work on today?`,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  });

  const [messages, setMessages]   = useState([makeWelcome()]);
  const [input, setInput]         = useState('');
  const [loading, setLoading]     = useState(false);
  const [chatId, setChatId]       = useState(null);
  const [showScroll, setShowScroll] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');

  const bottomRef   = useRef(null);
  const chatAreaRef = useRef(null);
  const inputRef    = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleScroll = () => {
    const el = chatAreaRef.current;
    if (!el) return;
    setShowScroll(el.scrollHeight - el.scrollTop - el.clientHeight > 200);
  };

  const sendMessage = async (text) => {
    const content = (text || input).trim();
    if (!content || loading) return;

    const userMsg = {
      role: 'user',
      content,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    inputRef.current?.focus();

    try {
      const payload = { message: content };
      if (chatId) payload.chatId = chatId;

      const res = await api.post('/ai/chat', payload);

      // Backend: successResponse(res, "AI response generated", { chatId, title, message })
      // So res.data = { success, message: "AI response generated", data: { chatId, title, message } }
      const data = res.data?.data;
      if (data?.chatId) setChatId(data.chatId);

      const reply = data?.message || "Sorry, I couldn't process that. Please try again.";

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Something went wrong. Please check your connection.';
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `⚠️ ${errMsg}`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const startNewChat = () => {
    setChatId(null);
    setMessages([makeWelcome()]);
    setInput('');
    inputRef.current?.focus();
  };

  const isFirstMessage = messages.length <= 1;

  const filteredSuggestions = activeFilter === 'All'
    ? SUGGESTIONS
    : SUGGESTIONS.filter((s) => s.category === activeFilter);

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col max-w-4xl mx-auto gap-4">

      {/* ── Header ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black italic tracking-tighter flex items-center gap-3">
            AI MENTOR
            <Sparkles size={20} className="text-primary animate-pulse" />
          </h1>
          <p className="text-sm opacity-50 font-medium">
            Powered by Gemini · Your 24/7 placement coach
          </p>
        </div>
        <button onClick={startNewChat} className="btn btn-outline btn-sm gap-2 font-bold">
          <Plus size={15} /> New Chat
        </button>
      </div>

      {/* ── Chat Box ── */}
      <div className="flex-1 bg-base-100 rounded-3xl border border-base-300 shadow-xl overflow-hidden flex flex-col min-h-0">

        {/* Top bar */}
        <div className="flex items-center gap-3 px-5 py-3 border-b border-base-300 bg-base-100">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow">
            <Bot size={16} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-black">PathFinder AI</p>
            <p className="text-xs opacity-40">Always online · Gemini 1.5 Flash</p>
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-xs opacity-50 font-medium">Online</span>
          </div>
        </div>

        {/* Messages */}
        <div
          ref={chatAreaRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto px-5 py-6 space-y-5 bg-base-200/30 min-h-0"
        >
          <AnimatePresence>
            {messages.map((msg, i) => (
              <MessageBubble
                key={i}
                msg={msg}
                userName={user?.name}
                isLatest={i === messages.length - 1}
              />
            ))}
          </AnimatePresence>

          {loading && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>

        {/* Scroll to bottom button */}
        <AnimatePresence>
          {showScroll && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="btn btn-circle btn-sm btn-primary absolute bottom-28 right-8 shadow-lg z-10"
            >
              <ChevronDown size={16} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* ── Suggestions (only on fresh chat) ── */}
        {isFirstMessage && (
          <div className="border-t border-base-300 bg-base-100 px-5 pt-3 pb-2">
            {/* Filter tabs */}
            <div className="flex gap-2 mb-2">
              {['All', 'DSA', 'Career', 'Concepts'].map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`btn btn-xs rounded-full font-bold transition-all ${
                    activeFilter === f ? 'btn-primary' : 'btn-ghost bg-base-200'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Suggestion pills */}
            <div className="flex flex-wrap gap-2 pb-1">
              {filteredSuggestions.map((s, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => sendMessage(s.text)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all hover:scale-105 active:scale-95 ${CATEGORY_COLORS[s.category]}`}
                >
                  {s.icon} {s.text}
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* ── Input Area ── */}
        <div className="px-4 py-4 bg-base-100 border-t border-base-300">
          <div className="flex gap-3 items-end">
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  // Auto resize
                  e.target.style.height = 'auto';
                  e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
                }}
                onKeyDown={handleKeyDown}
                placeholder="Ask anything — DSA, system design, career advice, interview prep..."
                className="textarea textarea-bordered w-full resize-none rounded-2xl pl-4 pr-4 py-3 focus:border-primary text-sm leading-relaxed min-h-[48px] max-h-[120px] overflow-y-auto"
                rows={1}
              />
            </div>

            <button
              onClick={() => sendMessage()}
              disabled={!input.trim() || loading}
              className="btn btn-primary rounded-2xl h-12 w-12 p-0 min-h-0 shrink-0 disabled:opacity-40"
            >
              {loading
                ? <Loader2 size={18} className="animate-spin" />
                : <Send size={18} />}
            </button>
          </div>

          <p className="text-[10px] opacity-25 text-center mt-2 font-medium">
            Enter to send · Shift+Enter for new line · AI can make mistakes, verify important info
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIAssistantPage;