import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Tutorials from './components/Tutorials';
import About from './components/About';
import Footer from './components/Footer';
import ChatAssistant from './components/ChatAssistant';
import { Page } from './types';
import { CREATED_BY } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);

  const renderContent = () => {
    switch (currentPage) {
      case Page.HOME:
        return (
          <>
            <Hero onNavigate={setCurrentPage} />
            <Tutorials />
            <About />
          </>
        );
      case Page.TUTORIALS:
        return (
          <div className="pt-20">
             <Tutorials />
          </div>
        );
      case Page.ABOUT:
        return (
          <div className="pt-20 min-h-screen flex flex-col">
            <About />
            <div className="flex-1 bg-dark-800/30"></div>
          </div>
        );
      case Page.CONTACT:
        return (
          <div className="pt-20 min-h-screen bg-dark-900 flex items-center justify-center px-4">
            <div className="max-w-lg w-full bg-dark-800 p-8 rounded-2xl border border-dark-700 text-center">
              <h2 className="text-2xl font-bold text-white mb-4">Contacto</h2>
              <p className="text-gray-400 mb-6">
                ¿Interesado en mentorías o consultoría empresarial? Escríbenos.
              </p>
              <a 
                href="mailto:cursosweb50@gmail.com" 
                className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-500 transition-colors"
              >
                Enviar Correo
              </a>
              <div className="mt-8 pt-6 border-t border-dark-700">
                <p className="text-xs text-gray-500">Sitio gestionado por {CREATED_BY}</p>
              </div>
            </div>
          </div>
        );
      default:
        return <Hero onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 font-sans text-gray-100 selection:bg-primary-500 selection:text-white">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      
      <main>
        {renderContent()}
      </main>

      <Footer />
      
      {/* Floating AI Assistant */}
      <ChatAssistant />
    </div>
  );
};

export default App;