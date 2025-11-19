import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey });

export const generateChatResponse = async (
  message: string,
  history: { role: 'user' | 'model'; text: string }[]
): Promise<string> => {
  if (!apiKey) {
    return "Error: API Key no configurada. Por favor configura process.env.API_KEY.";
  }

  try {
    const model = 'gemini-2.5-flash';
    
    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: `Eres el asistente virtual experto del portal educativo 'Recursos Tecnológicos 2025' creado por CursosWeb50.
        Tu nombre es 'Tutor Office IA'.
        Eres un experto en Microsoft Office (Excel, Word, PowerPoint), Sistemas Operativos Windows, Productividad y Herramientas Digitales.
        Ya NO enseñas Java o Spring. Tu foco es la ofimática y la informática de usuario.
        Responde a las preguntas de los usuarios sobre fórmulas de Excel, formatos de Word, trucos de Windows y seguridad básica.
        Si te preguntan por enlaces, sugiéreles revisar la sección de Tutoriales de la web.
        Usa formato Markdown para tablas o listas de pasos.
        `,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message });
    return result.text || "Lo siento, no pude generar una respuesta.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Hubo un error al conectar con el tutor inteligente. Por favor intenta más tarde.";
  }
};