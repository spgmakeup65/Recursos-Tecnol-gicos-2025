import React from 'react';
import { Github, Twitter, Linkedin, ExternalLink } from 'lucide-react';
import { CREATED_BY, SITE_NAME } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-950 border-t border-dark-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold text-white mb-4">{SITE_NAME}</h3>
            <p className="text-gray-400 text-sm max-w-xs mb-4">
              La plataforma educativa definitiva para aprender ofimática y sistemas operativos. Contenido revisado y actualizado para 2025.
            </p>
            <div className="flex space-x-4">
              <a href="https://twitter.com/Microsoft365" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary-500 transition-colors" aria-label="Microsoft Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://github.com/microsoft/PowerToys" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary-500 transition-colors" aria-label="PowerToys Github">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/showcase/microsoft-365/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary-500 transition-colors" aria-label="Microsoft LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Material Oficial</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="https://support.microsoft.com/es-es/excel" target="_blank" rel="noopener noreferrer" className="hover:text-primary-400 flex items-center gap-1">
                  Ayuda de Excel <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://create.microsoft.com/es-es/search?query=Word" target="_blank" rel="noopener noreferrer" className="hover:text-primary-400 flex items-center gap-1">
                  Plantillas Word <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://learn.microsoft.com/es-es/training/" target="_blank" rel="noopener noreferrer" className="hover:text-primary-400 flex items-center gap-1">
                  Microsoft Learn <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://ninite.com/" target="_blank" rel="noopener noreferrer" className="hover:text-primary-400 flex items-center gap-1">
                  Instalador Ninite <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Legal & Soporte</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="https://support.microsoft.com/es-es" target="_blank" rel="noopener noreferrer" className="hover:text-primary-400">Soporte Técnico</a></li>
              <li><a href="https://creativecommons.org/licenses/?lang=es" target="_blank" rel="noopener noreferrer" className="hover:text-primary-400">Licencias CC</a></li>
              <li><a href="mailto:cursosweb50@gmail.com" className="hover:text-primary-400">Contacto Email</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-dark-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs text-center md:text-left">
            © 2025 {SITE_NAME}. Un proyecto educativo independiente.
          </p>
          <div className="text-gray-500 text-xs flex items-center gap-2">
            <span>Actualizado por</span>
            <span className="text-primary-500 font-bold px-2 py-1 bg-primary-900/20 rounded border border-primary-800">
              {CREATED_BY}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;