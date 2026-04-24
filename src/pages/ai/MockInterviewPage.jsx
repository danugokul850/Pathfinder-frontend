import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Video, Mic, MessageSquare, Power, AlertCircle } from 'lucide-react';
import Button from '../../components/common/Button';

const MockInterviewPage = () => {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black italic">MOCK INTERVIEW</h1>
          <p className="opacity-60 text-sm">Topic: <span className="font-bold text-primary">Full Stack Fundamentals</span></p>
        </div>
        <Button 
          variant={isActive ? "danger" : "primary"} 
          onClick={() => setIsActive(!isActive)}
          className="gap-2"
        >
          {isActive ? <><Power size={18}/> End Session</> : "Start AI Interview"}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Video Feed Area */}
        <div className="lg:col-span-2 aspect-video bg-neutral rounded-3xl relative overflow-hidden shadow-2xl border-4 border-base-300">
          {!isActive ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-neutral-content space-y-4">
              <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center animate-pulse">
                <Video size={40} />
              </div>
              <p className="font-bold tracking-widest opacity-50">CAMERA PREVIEW OFF</p>
            </div>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center"><Mic size={20} className="text-white"/></div>
                <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20 text-white text-xs font-bold">LIVE FEED: ENCRYPTED</div>
              </div>
            </div>
          )}
        </div>

        {/* AI Transcript & Feedback */}
        <div className="card bg-base-100 border border-base-300 shadow-xl h-[450px] flex flex-col">
          <div className="p-4 border-b border-base-300 flex items-center gap-2">
            <MessageSquare size={18} className="text-primary"/>
            <span className="font-black text-xs uppercase">Interview Transcript</span>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-base-200/30">
            {isActive ? (
              <>
                <div className="bg-primary/10 p-3 rounded-2xl rounded-tl-none text-xs font-medium border border-primary/20">
                  <strong>AI:</strong> Welcome Gokul. Let's start. Can you explain the difference between a Class-based component and a Functional component in React?
                </div>
                <div className="flex justify-center py-4">
                   <span className="loading loading-wave loading-sm text-primary"></span>
                   <p className="text-[10px] ml-2 opacity-50 italic">AI is listening...</p>
                </div>
              </>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center opacity-30">
                <AlertCircle size={32} className="mb-2"/>
                <p className="text-xs font-bold">Start the session to begin the transcript.</p>
              </div>
            )}
          </div>

          <div className="p-4 bg-base-100 border-t border-base-300">
             <div className="flex justify-between text-[10px] font-black uppercase opacity-40">
                <span>Confidence Score</span>
                <span>--%</span>
             </div>
             <progress className="progress progress-primary w-full" value="0" max="100"></progress>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MockInterviewPage;