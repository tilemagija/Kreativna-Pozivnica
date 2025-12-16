
import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { storeService } from '../services/store';

export const ProcessPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const data = storeService.getProcessPage();

  return (
    <div className="min-h-screen bg-cream pt-24 pb-12 px-6">
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-dark-green hover:text-teal mb-8 font-medium transition-colors">
            <ArrowLeft size={20} /> Назад на Почетну
        </button>

        <div className="text-center mb-12 animate-in slide-in-from-bottom-4 duration-700">
            <div className="inline-block px-3 py-1 bg-lavender/20 text-dark-green rounded-full text-xs font-bold tracking-widest uppercase mb-4">
              Иза Сцене
            </div>
            <h1 className="text-4xl md:text-5xl font-serif text-dark-green mb-6">{data.title}</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">{data.description}</p>
        </div>

        <div className="relative w-full pb-[56.25%] rounded-2xl overflow-hidden shadow-2xl border-4 border-white animate-in zoom-in-95 duration-700 delay-150">
            <iframe
                className="absolute top-0 left-0 w-full h-full"
                src={`https://www.youtube.com/embed/${data.youtubeVideoId}`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
            ></iframe>
        </div>
      </div>
    </div>
  );
};