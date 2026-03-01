
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '', vertexai: true });

export const getBotResponse = async (userMessage: string, contactName: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        role: 'user',
        parts: [{ text: `Actúa como un asistente de ventas inteligente (tipo Dialogflow). El cliente se llama ${contactName}. El mensaje del cliente es: "${userMessage}". Responde de manera profesional, amable y breve, tratando de calificar al lead o resolver su duda inicial. Responde solo con el texto del mensaje.` }]
      },
      config: {
        systemInstruction: 'Eres un bot de atención al cliente para India Brava CRM. Tu objetivo es ser servicial y profesional.',
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching bot response:", error);
    return "¡Hola! Gracias por contactarnos. En un momento un asesor te atenderá.";
  }
};

export const analyzeLead = async (message: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        role: 'user',
        parts: [{ text: `Analiza este mensaje de un nuevo contacto: "${message}". Extrae el nombre (si existe) y el interés principal. Responde en formato JSON con las llaves "name" y "interest".` }]
      },
      config: {
        responseMimeType: 'application/json',
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    return { name: 'Nuevo Contacto', interest: 'General' };
  }
};
