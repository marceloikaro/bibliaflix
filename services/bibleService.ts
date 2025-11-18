import type { Verse, ChapterContent } from '../types';

const API_BASE_URL = 'https://bible-api.com';

// A simple cache to avoid re-fetching the same data
const cache = new Map<string, any>();

async function fetchWithCache<T,>(url: string): Promise<T> {
  if (cache.has(url)) {
    return Promise.resolve(cache.get(url));
  }
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Erro na API da Bíblia: ${response.statusText}`);
  }
  const data = await response.json();
  cache.set(url, data);
  return data;
}

export const getVerse = async (reference: string): Promise<Verse> => {
  const url = `${API_BASE_URL}/${encodeURIComponent(reference)}?translation=almeida`;
  const data = await fetchWithCache<{reference: string; verses: any[]; text: string}>(url);
  
  // The API response structure varies for single vs multiple verses.
  if (data.verses && data.verses.length > 0) {
     return { ...data.verses[0], reference: data.reference };
  }
  
  // Fallback for single verse requests that return a simpler structure
  const [bookname, chapterAndVerse] = reference.split(/ (\d+.*)/);
  const [chapter, verse] = chapterAndVerse.split(':');
  
  return {
    bookname,
    chapter,
    verse,
    text: data.text.replace(/\n/g, ' '),
    reference: data.reference,
  };
};

export const getChapter = async (book: string, chapter: number): Promise<ChapterContent> => {
  const url = `${API_BASE_URL}/${encodeURIComponent(book)} ${chapter}?translation=almeida`;
  // FIX: The API response for verses uses 'book_name', which differs from the local 'Verse' type's 'bookname' property.
  // Typing the fetched verses as 'any[]' allows for correct mapping and resolves the type errors.
  const data = await fetchWithCache<{reference: string; verses: any[]}>(url);
  return {
    bookname: data.verses[0].book_name,
    chapter: chapter,
    verses: data.verses.map(v => ({
      bookname: v.book_name,
      chapter: v.chapter.toString(),
      verse: v.verse.toString(),
      text: v.text,
      reference: `${v.book_name} ${v.chapter}:${v.verse}`,
    })),
  };
};