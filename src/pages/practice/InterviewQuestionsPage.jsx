import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Bot, User, Loader2, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../../services/api';
import { useAuth } from '../../hooks/useAuth';

const DOMAINS = [
  { label: 'Software Engineering', value: 'software-engineering' },
  { label: 'AI / ML', value: 'ai-ml' },
  { label: 'Data Analytics', value: 'data-analytics' },
];

const DIFFICULTY = ['Easy', 'Medium', 'Hard'];

const InterviewQuestionsPage = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [domain, setDomain] = useState(user?.career?.domain || 'software-engineering');
  const [difficulty, setDifficulty] = useState('Medium');
  const [started, setStarted] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const startInterview = async () => {
    setStarted(true);
    setMessages([]);
    setLoading(true);
    try {
      const res = await api.post('/ai/mock-interview/start', { domain, difficulty });
      const question = res.data?.data?.question || res.data?.question || 'Tell me about yourself.';
      setMessages([{ role: 'assistant', content: question }]);
    } catch {
      setMessages([{ role: 'assistant', content: `Hi ${user?.name?.split(' ')[0] || 'there'}! Let's start your mock interview. Tell me about yourself and your experience with ${domain}.` }]);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: 'user', content: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await api.post('/ai/mock-interview/respond', {
        message: userMsg.content,
        history: messages,
        domain,
        difficulty,
      });
      const reply = res.data?.data?.reply || res.data?.reply || 'Good answer! Here is a follow-up question: Can you explain more?';
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', content: 'Sorry, something went wrong. Please try again.' }]);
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

  if (!started) {
    return (
      <div className="space-y-8 max-w-2xl mx-auto">
        <header>
          <h1 className="text-4xl font-black italic tracking-tighter">AI MOCK INTERVIEW</h1>
          <p className="opacity-60 font-medium">Practice with an AI interviewer tailored to your domain.</p>
        </header>

        <div className="card bg-base-100 border border-base-300 shadow-sm p-8 space-y-6">
          <div>
            <label className="label font-bold text-xs uppercase opacity-60">Select Domain</label>
            <div className="flex flex-wrap gap-2 mt-2">
              {DOMAINS.map((d) => (
                <button
                  key={d.value}
                  onClick={() => setDomain(d.value)}
                  className={`btn btn-sm ${domain === d.value ? 'btn-primary' : 'btn-outline'}`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="label font-bold text-xs uppercase opacity-60">Difficulty</label>
            <div className="flex gap-2 mt-2">
              {DIFFICULTY.map((d) => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={`btn btn-sm ${difficulty === d ? 'btn-secondary' : 'btn-outline'}`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <button onClick={startInterview} className="btn btn-primary btn-block btn-lg gap-2">
            <Bot size={20}/> Start Interview
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[80vh] max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-black italic tracking-tighter">MOCK INTERVIEW</h1>
          <p className="text-xs opacity-50 font-medium">{domain} • {difficulty}</p>
        </div>
        <button onClick={() => setStarted(false)} className="btn btn-sm btn-ghost gap-2">
          <RefreshCw size={14}/> Restart
        </button>
      </div>

      {/* Chat */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 pb-4">
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'assistant' ? 'bg-primary text-primary-content' : 'bg-base-300'}`}>
                {msg.role === 'assistant' ? <Bot size={16}/> : <User size={16}/>}
              </div>
              <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${msg.role === 'assistant' ? 'bg-base-100 border border-base-300' : 'bg-primary text-primary-content'}`}>
                {msg.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-primary text-primary-content flex items-center justify-center">
              <Bot size={16}/>
            </div>
            <div className="bg-base-100 border border-base-300 p-4 rounded-2xl">
              <Loader2 size={16} className="animate-spin text-primary"/>
            </div>
          </div>
        )}
        <div ref={bottomRef}/>
      </div>

      {/* Input */}
      <div className="flex gap-3 mt-4">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your answer... (Enter to send)"
          className="textarea textarea-bordered flex-1 resize-none h-14 leading-tight"
          rows={1}
        />
        <button
          onClick={sendMessage}
          disabled={!input.trim() || loading}
          className="btn btn-primary h-14 px-5"
        >
          <Send size={18}/>
        </button>
      </div>
    </div>
  );
};

export default InterviewQuestionsPage;