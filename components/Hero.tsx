import React from 'react';
import { ArrowRight, BookOpen, Download, ExternalLink } from 'lucide-react';
import { Page } from '../types';
import { SITE_SUBTITLE } from '../constants';

interface HeroProps {
  onNavigate: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <div className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 w-full -translate-x-1/2 h-full z-0 pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[128px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-900/30 border border-primary-700/50 mb-8">
          <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
          <span className="text-xs font-medium text-primary-300 tracking-wide uppercase">Documentos Actualizados 2025</span>
        </div>
        
        <h1 className="text-5xl sm:text-7xl font-extrabold text-white tracking-tight mb-6">
          Recursos de Ofimática <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-indigo-400">
            Edición CursosWeb50
          </span>
        </h1>
        
        <p className="mt-4 text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          {SITE_SUBTITLE}. Hemos actualizado todos los ejercicios de Excel, manuales de Word y utilidades de Windows al estándar 2025.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => onNavigate(Page.TUTORIALS)}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-primary-600 rounded-xl hover:bg-primary-500 transition-all duration-200 shadow-lg shadow-primary-600/20 hover:scale-105"
          >
            <BookOpen className="w-5 h-5" />
            Explorar Recursos
          </button>
          <a 
            href="https://create.microsoft.com/es-es"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-gray-300 bg-dark-800 border border-dark-700 rounded-xl hover:bg-dark-700 hover:text-white transition-all duration-200"
          >
            <ExternalLink className="w-5 h-5" />
            Descargas Oficiales MS
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;