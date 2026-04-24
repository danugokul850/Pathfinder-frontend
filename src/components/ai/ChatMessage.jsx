import React from 'react';
import { Bot, User } from 'lucide-react';

const ChatMessage = ({ message }) => {
  const isAI = message.role === 'ai';

  return (
    <div className={`chat ${isAI ? 'chat-start' : 'chat-end'} mb-4`}>
      <div className="chat-image avatar">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${isAI ? 'bg-primary/10 border-primary/20 text-primary' : 'bg-base-300 border-base-300'}`}>
          {isAI ? <Bot size={16} /> : <User size={16} />}
        </div>
      </div>
      
      <div className={`chat-bubble text-sm leading-relaxed shadow-sm ${
        isAI 
        ? 'bg-base-100 text-base-content border border-base-300' 
        : 'bg-primary text-primary-content'
      }`}>
        {message.text}
      </div>
      
      <div className="chat-footer opacity-40 text-[10px] mt-1 uppercase tracking-tighter font-bold">
        {isAI ? 'PathFinder AI' : 'You'}
      </div>
    </div>
  );
};

export default ChatMessage;