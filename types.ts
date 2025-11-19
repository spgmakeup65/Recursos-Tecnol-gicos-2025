export interface Resource {
  id: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  fileType: 'PDF' | 'XLSX' | 'DOCX' | 'ZIP' | 'VIDEO';
  downloadSize: string;
  image: string;
  link: string; // Added for clickable actions
}

export interface TechItem {
  name: string;
  icon: React.ReactNode;
  description: string;
}

export enum Page {
  HOME = 'HOME',
  TUTORIALS = 'TUTORIALS',
  ABOUT = 'ABOUT',
  CONTACT = 'CONTACT'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}