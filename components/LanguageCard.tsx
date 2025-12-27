
import React from 'react';
import { Volume2 } from 'lucide-react';
import { speakText } from '../services/geminiService';

interface LanguageCardProps {
  label: string;
  text: string;
  subtext?: string;
  voice: 'Kore' | 'Puck' | 'Zephyr' | 'Charon' | 'Fenrir';
  bgColor: string;
  textColor: string;
}

const LanguageCard: React.FC<LanguageCardProps> = ({ label, text, subtext, voice, bgColor, textColor }) => {
  const handleListen = () => {
    // If it's the Chinese one, we might want to speak both if desired, but usually just the main text.
    speakText(text, voice);
  };

  return (
    <div className={`${bgColor} ${textColor} p-4 rounded-2xl shadow-sm flex items-center justify-between border-2 border-white/50 transition-transform active:scale-95`}>
      <div className="flex-1">
        <span className="text-xs font-bold uppercase tracking-wider opacity-70">{label}</span>
        <div className="mt-1">
          <p className="text-xl font-bold">{text}</p>
          {subtext && <p className="text-sm italic opacity-80">{subtext}</p>}
        </div>
      </div>
      <button 
        onClick={handleListen}
        className="ml-4 p-3 bg-white/30 rounded-full hover:bg-white/50 transition-colors"
        title={`Listen in ${label}`}
      >
        <Volume2 size={24} />
      </button>
    </div>
  );
};

export default LanguageCard;
