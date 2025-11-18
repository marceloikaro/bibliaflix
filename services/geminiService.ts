
import { GoogleGenAI } from "@google/genai";

// Assume process.env.API_KEY is configured in the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export async function getVerseOfTheDayReference(): Promise<string> {
  try {
    const prompt = `Sugira um único versículo bíblico inspirador e conhecido. Forneça apenas a referência do versículo, por exemplo: João 3:16. Responda em português do Brasil.`;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text.trim();
  } catch (error) {
    console.error("Erro na API Gemini ao buscar referência do versículo:", error);
    // Return a reliable fallback
    return "João 3:16";
  }
}

export async function getBookSummary(bookName: string): Promise<string> {
  try {
    const prompt = `Forneça um resumo de um parágrafo do livro bíblico de ${bookName}, no estilo de uma descrição de trailer de filme. Seja dramático e envolvente, despertando a curiosidade do leitor. Responda em português do Brasil.`;
     const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text.trim();
  } catch (error)
  {
    console.error(`Erro na API Gemini ao buscar resumo de ${bookName}:`, error);
    return `Não foi possível carregar o resumo para ${bookName}. Por favor, tente novamente mais tarde.`;
  }
}
