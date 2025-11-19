import React from 'react';
import { Resource, TechItem } from './types';
import { FileText, Table, Box, Monitor, Smartphone, PenTool } from 'lucide-react';

export const SITE_NAME = "Recursos Tecnológicos 2025";
export const SITE_SUBTITLE = "Actualización Integral de Ofimática & Sistemas";
export const CREATED_BY = "CursosWeb50";

export const DOWNLOADABLE_RESOURCES: Resource[] = [
  {
    id: 'excel-pack-2025',
    title: 'Curso Excel: Fórmulas y Funciones',
    summary: 'Centro de aprendizaje oficial de Microsoft. Domina las funciones SI, BUSCARV y Tablas Dinámicas con ejercicios interactivos y vídeos actualizados.',
    category: 'Microsoft Excel',
    date: 'Actualizado Enero 2025',
    fileType: 'XLSX',
    downloadSize: 'Curso Web',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    link: 'https://support.microsoft.com/es-es/office/aprendizaje-de-excel-9bc05390-e94c-46af-a5b3-d7c22f6990bb'
  },
  {
    id: 'word-thesis-2025',
    title: 'Plantillas Tesis y Redacción',
    summary: 'Acceso directo a Microsoft Create. Descarga plantillas profesionales para Tesis, Informes APA y Currículums modernos listos para editar.',
    category: 'Microsoft Word',
    date: 'Febrero 2025',
    fileType: 'DOCX',
    downloadSize: 'Repositorio',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800',
    link: 'https://create.microsoft.com/es-es/search?query=Informes'
  },
  {
    id: 'ppt-design-2025',
    title: 'Diseño de Presentaciones (PPT)',
    summary: 'Colección de plantillas modernas para presentaciones de impacto. Encuentra diseños para pitch decks, educación y conferencias.',
    category: 'Microsoft PowerPoint',
    date: 'Marzo 2025',
    fileType: 'DOCX',
    downloadSize: 'Plantillas',
    image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=800',
    link: 'https://create.microsoft.com/es-es/search?query=Presentaciones'
  },
  {
    id: 'copilot-ai-2025',
    title: 'Microsoft Copilot IA',
    summary: 'Tu compañero de inteligencia artificial diario. Aprende a usar Copilot para generar textos, imágenes y resumir documentos en Edge y Windows.',
    category: 'Inteligencia Artificial',
    date: 'Marzo 2025',
    fileType: 'VIDEO',
    downloadSize: 'Herramienta',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    link: 'https://copilot.microsoft.com/'
  },
  {
    id: 'windows-god-mode',
    title: 'Microsoft PowerToys 2025',
    summary: 'La herramienta definitiva para usuarios avanzados de Windows 10/11. Incluye FancyZones, PowerRename y selectores de color. Descarga oficial segura.',
    category: 'Sistemas Operativos',
    date: 'Marzo 2025',
    fileType: 'ZIP',
    downloadSize: 'GitHub Oficial',
    image: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&q=80&w=800',
    link: 'https://learn.microsoft.com/es-es/windows/powertoys/install'
  },
  {
    id: 'usb-portable-2025',
    title: 'PortableApps Suite',
    summary: 'Tu oficina en un USB. Descarga la suite completa que incluye LibreOffice, Chrome, GIMP y Notepad++ sin necesidad de instalación local.',
    category: 'Productividad',
    date: 'Abril 2025',
    fileType: 'ZIP',
    downloadSize: 'Plataforma',
    image: 'https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?auto=format&fit=crop&q=80&w=800',
    link: 'https://portableapps.com/apps'
  },
  {
    id: 'finance-dashboard',
    title: 'Plantillas Excel Financieras',
    summary: 'Colección de balances, presupuestos y calculadoras de préstamos. Recursos gratuitos de alta calidad verificados por Microsoft.',
    category: 'Microsoft Excel',
    date: 'Marzo 2025',
    fileType: 'XLSX',
    downloadSize: 'Plantillas',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    link: 'https://create.microsoft.com/es-es/search?query=finanzas'
  },
  {
    id: 'typing-mastery',
    title: 'TypingClub: Mecanografía',
    summary: 'La mejor plataforma interactiva para aprender mecanografía táctil en 2025. Gamificación y seguimiento de progreso gratuito.',
    category: 'Productividad',
    date: 'Enero 2025',
    fileType: 'VIDEO',
    downloadSize: 'Acceso Web',
    image: 'https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&q=80&w=800',
    link: 'https://www.typingclub.com/es'
  }
];

export const TECH_STACK: TechItem[] = [
  { name: 'Excel Expert', icon: <Table className="w-6 h-6" />, description: 'Tablas Dinámicas & Macros.' },
  { name: 'Word Profesional', icon: <FileText className="w-6 h-6" />, description: 'Informes & Tesis.' },
  { name: 'Windows Pro', icon: <Monitor className="w-6 h-6" />, description: 'Configuración Avanzada.' },
  { name: 'Portable Apps', icon: <Box className="w-6 h-6" />, description: 'Software USB.' },
  { name: 'Copilot IA', icon: <Smartphone className="w-6 h-6" />, description: 'Asistencia Inteligente.' },
  { name: 'Diseño PPT', icon: <PenTool className="w-6 h-6" />, description: 'Presentaciones 2025.' }
];