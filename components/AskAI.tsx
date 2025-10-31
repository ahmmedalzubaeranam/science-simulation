import React, { useState } from 'react';
import { generateContent } from '../services/geminiService';
import type { ChatMessage } from '../types';
import { SparklesIcon, SendIcon, LoaderCircleIcon, UserIcon, BotIcon } from './icons';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';
import MarkdownRenderer from './MarkdownRenderer';

interface AskAIProps {
  experimentTopic: string;
}

const AskAI: React.FC<AskAIProps> = ({ experimentTopic }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { language } = useLanguage();
  const t = translations[language];

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || isLoading) return;

    const newMessages: ChatMessage[] = [...messages, { role: 'user', content: userInput }];
    setMessages(newMessages);
    setUserInput('');
    setIsLoading(true);

    const prompt = language === 'bn'
      ? `You are a friendly science teacher for children. Your name is 'বিজ্ঞানী বন্ধু'. Answer the following question about ${experimentTopic} in simple, encouraging Bengali. Format your answer with Markdown (like lists or bold text) to make it easy for a 10-year-old to read.\n\nQuestion: ${userInput}`
      : `You are a friendly science teacher for children. Your name is 'Science Friend'. Answer the following question about ${experimentTopic} in simple, encouraging English. Format your answer with Markdown (like lists or bold text) to make it easy for a 10-year-old to read.\n\nQuestion: ${userInput}`;
      
    const aiResponse = await generateContent(prompt);

    setMessages([...newMessages, { role: 'model', content: aiResponse }]);
    setIsLoading(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-xl font-bold text-slate-700 mb-4 flex items-center gap-2">
        <SparklesIcon className="w-6 h-6 text-blue-500" />
        {t.askAiTitle}
      </h3>
      <div className="h-64 overflow-y-auto pr-4 mb-4 space-y-4 border rounded-lg p-4 bg-slate-50">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 text-center">
             <p>{t.askAiPlaceholder1}</p>
             <p className="italic">{t.askAiPlaceholder2}</p>
          </div>
        )}
        {messages.map((msg, index) => (
          <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
            {msg.role === 'model' && <div className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center"><BotIcon className="w-5 h-5 text-emerald-600"/></div>}
            <div className={`max-w-md p-3 rounded-lg ${msg.role === 'user' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-900'}`}>
              {msg.role === 'model' ? <MarkdownRenderer content={msg.content} /> : <p>{msg.content}</p>}
            </div>
             {msg.role === 'user' && <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center"><UserIcon className="w-5 h-5 text-blue-600"/></div>}
          </div>
        ))}
        {isLoading && (
           <div className="flex items-start gap-3">
             <div className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center"><BotIcon className="w-5 h-5 text-emerald-600"/></div>
             <div className="max-w-md p-3 rounded-lg bg-emerald-100 flex items-center">
                <LoaderCircleIcon className="w-5 h-5 text-emerald-600 animate-spin" />
             </div>
           </div>
        )}
      </div>
      <form onSubmit={handleSendMessage} className="flex items-center gap-2">
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder={t.askAiInputPlaceholder}
          className="flex-grow p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !userInput.trim()}
          className="p-3 bg-blue-500 text-white rounded-lg disabled:bg-blue-300 disabled:cursor-not-allowed hover:bg-blue-600 transition flex items-center justify-center"
        >
          {isLoading ? <LoaderCircleIcon className="w-6 h-6 animate-spin" /> : <SendIcon className="w-6 h-6" />}
        </button>
      </form>
    </div>
  );
};

export default AskAI;