import React, { useState } from 'react';
import { SparklesIcon, BoxIcon, HeartIcon } from './Icons';

interface AuthViewProps {
  onLogin: () => void;
}

export const AuthView: React.FC<AuthViewProps> = ({ onLogin }) => {
  const [isStarting, setIsStarting] = useState(false);

  const handleStart = () => {
    setIsStarting(true);
    // Small delay for animation effect
    setTimeout(() => {
        onLogin();
    }, 600);
  };

  return (
    <div className="flex flex-col h-full bg-cream items-center justify-center px-8 text-center relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-20%] w-96 h-96 bg-yellow-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
      
      {/* Floating Icons Animation */}
      <div className="absolute top-20 right-10 text-pink-300 animate-bounce duration-[3000ms]">
         <HeartIcon className="w-8 h-8 rotate-12" fill />
      </div>
      <div className="absolute bottom-32 left-8 text-stone-300 animate-bounce duration-[4000ms]">
         <BoxIcon className="w-10 h-10 -rotate-12" />
      </div>

      <div className={`z-10 flex flex-col items-center transition-all duration-500 ${isStarting ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
        {/* Logo / Hero Image */}
        <div className="relative mb-10">
            <div className="w-32 h-32 bg-white rounded-[2rem] shadow-xl shadow-pink-100 flex items-center justify-center rotate-3 border border-stone-50">
                <span className="text-6xl filter drop-shadow-sm">🧸</span>
            </div>
            <div className="absolute -top-4 -right-4 bg-pink-400 text-white p-2 rounded-full shadow-lg">
                <SparklesIcon className="w-6 h-6" />
            </div>
        </div>
        
        <h1 className="text-4xl font-black text-stone-800 mb-4 tracking-tight">Collecti</h1>
        <p className="text-stone-500 mb-12 max-w-[260px] leading-relaxed font-medium">
          Curate your personal sanctuary.<br/>
          Track every treasure and memory.
        </p>

        <button 
          onClick={handleStart}
          className="group relative w-full max-w-[280px] bg-stone-800 text-white rounded-2xl py-5 px-6 font-bold text-lg shadow-xl shadow-stone-200 transition-all active:scale-95 hover:bg-stone-900 overflow-hidden"
        >
            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            <span className="relative flex items-center justify-center gap-2">
                Get Started
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
            </span>
        </button>

        <p className="mt-8 text-[10px] text-stone-400 font-medium uppercase tracking-widest">
          Personal Collection Tracker
        </p>
      </div>
    </div>
  );
};