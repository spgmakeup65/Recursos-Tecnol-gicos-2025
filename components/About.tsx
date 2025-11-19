import React from 'react';
import { CREATED_BY, SITE_NAME } from '../constants';

const About: React.FC = () => {
  return (
    <div className="py-16 bg-dark-800/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white">Sobre {SITE_NAME}</h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto mt-4 rounded-full" />
        </div>
        
        <div className="prose prose-invert prose-lg mx-auto text-gray-300 bg-dark-900 p-8 rounded-2xl border border-dark-700 shadow-xl">
          <p className="mb-6">
            Bienvenido al portal de referencia para el aprendizaje de ofimática y sistemas operativos. Este proyecto es una <strong>reedición completa y actualizada al 2025</strong> creada por el equipo de <strong>{CREATED_BY}</strong>.
          </p>
          <p className="mb-6">
            Hemos recuperado y modernizado los contenidos clásicos que miles de estudiantes utilizaron para aprender informática básica. Ahora, estos recursos integran las últimas novedades de <strong>Microsoft 365, Windows 11/12 y herramientas de Inteligencia Artificial</strong>.
          </p>
          <p className="mb-6">
            Nuestro objetivo es proporcionar acceso gratuito y de calidad a tutoriales esenciales para el entorno laboral moderno.
          </p>
          
          <div className="bg-primary-900/20 p-6 rounded-xl border-l-4 border-primary-500 mt-8">
            <p className="text-primary-200 italic m-0 font-medium">
              "Actualizamos el conocimiento del pasado con la tecnología del futuro."
            </p>
            <p className="text-right text-sm text-primary-400 mt-2 font-bold">- Equipo {CREATED_BY}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;