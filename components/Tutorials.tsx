import React, { useState, useMemo } from 'react';
import { Download, Calendar, Search, FileText, Table, Box, Film, File, ExternalLink } from 'lucide-react';
import { DOWNLOADABLE_RESOURCES, TECH_STACK } from '../constants';

const Tutorials: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredResources = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return DOWNLOADABLE_RESOURCES.filter(resource => 
      resource.title.toLowerCase().includes(query) || 
      resource.category.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'DOCX': return <FileText className="w-4 h-4" />;
      case 'XLSX': return <Table className="w-4 h-4" />;
      case 'ZIP': return <Box className="w-4 h-4" />;
      case 'VIDEO': return <Film className="w-4 h-4" />;
      default: return <File className="w-4 h-4" />;
    }
  };

  return (
    <div className="py-16 sm:py-24 relative min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12 md:text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-white sm:text-4xl mb-4">Biblioteca de Recursos & Bundles 2025</h2>
          <p className="text-lg text-gray-400">
            Accede a nuestra colección curada de ejercicios prácticos y plantillas profesionales. Utiliza el buscador para filtrar por herramienta (Excel, Word) o tipo de tarea.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-16 relative">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400 group-focus-within:text-primary-500 transition-colors" />
            </div>
            <input
              type="text"
              className="block w-full pl-11 pr-4 py-4 bg-dark-900 border border-dark-700 rounded-xl leading-5 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 sm:text-sm transition-all shadow-lg hover:border-dark-600"
              placeholder="Buscar: 'Ejercicios Excel', 'Tesis', 'Portable'..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                 <button onClick={() => setSearchQuery('')} className="text-xs text-gray-500 hover:text-white p-1">Limpiar</button>
              </div>
            )}
          </div>
        </div>

        {/* Tech Stack Icons Filter Hint */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {TECH_STACK.map((tech, idx) => (
            <button 
              key={idx} 
              onClick={() => setSearchQuery(tech.name.split(' ')[0])}
              className="flex items-center gap-3 px-4 py-3 bg-dark-800/50 border border-dark-700 rounded-lg hover:border-primary-500/50 hover:bg-dark-800 transition-all group cursor-pointer"
            >
              <div className="text-primary-400 group-hover:text-primary-300 transition-colors">
                {tech.icon}
              </div>
              <div className="flex flex-col text-left">
                <span className="text-sm font-semibold text-gray-200">{tech.name}</span>
                <span className="text-[10px] text-gray-500">{tech.description}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Grid */}
        {filteredResources.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredResources.map((resource) => (
              <article 
                key={resource.id}
                className="flex flex-col bg-dark-900 rounded-2xl overflow-hidden border border-dark-800 hover:border-primary-500/30 transition-all duration-300 hover:-translate-y-1 shadow-2xl shadow-black/20 group"
              >
                <a href={resource.link} target="_blank" rel="noopener noreferrer" className="h-48 overflow-hidden relative block cursor-pointer">
                  <img 
                    src={resource.image} 
                    alt={resource.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/20 to-transparent opacity-90" />
                  
                  {/* File Type Badge */}
                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    <span className="px-3 py-1 text-xs font-bold bg-dark-950/80 backdrop-blur-sm text-white border border-dark-700 rounded-lg flex items-center gap-2 shadow-lg">
                      {getFileIcon(resource.fileType)}
                      {resource.fileType}
                    </span>
                  </div>

                  <span className="absolute bottom-4 left-4 px-3 py-1 text-xs font-semibold bg-primary-600 text-white rounded-full shadow-lg shadow-primary-600/20">
                    {resource.category}
                  </span>
                </a>
                
                <div className="flex-1 p-6 flex flex-col">
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {resource.date}
                    </div>
                    <div className="text-primary-400 font-medium">
                      {resource.downloadSize}
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-white mb-3 leading-tight group-hover:text-primary-400 transition-colors">
                    <a href={resource.link} target="_blank" rel="noopener noreferrer" className="hover:underline">
                        {resource.title}
                    </a>
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-3">
                    {resource.summary}
                  </p>
                  
                  <a 
                    href={resource.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto w-full flex items-center justify-center gap-2 py-3 px-4 bg-dark-800 hover:bg-primary-600 text-gray-300 hover:text-white rounded-xl transition-all duration-200 text-sm font-medium group-hover:shadow-lg group-hover:shadow-primary-600/10 border border-dark-700 hover:border-transparent"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Obtener Recurso
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-dark-800/30 rounded-2xl border border-dark-800">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-dark-800 mb-4">
              <Search className="w-8 h-8 text-gray-500" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No se encontraron documentos</h3>
            <p className="text-gray-400">Intenta buscar por "Excel", "Word" o "Portable".</p>
            <button 
                onClick={() => setSearchQuery('')}
                className="mt-4 text-primary-500 hover:text-primary-400 font-medium text-sm"
            >
                Ver todos los recursos
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tutorials;