import React, { useState, useEffect, useCallback } from 'react';
import { getBookSummary } from '../services/geminiService';
import { getChapter } from '../services/bibleService';
import type { Book, ChapterContent, Verse } from '../types';
import { Spinner } from './Spinner';
import { CloseIcon, HeartIcon, HeartFilledIcon } from './icons';

interface BookModalProps {
  book: Book;
  onClose: () => void;
  favorites: Verse[];
  onToggleFavorite: (verse: Verse) => void;
}

export const BookModal: React.FC<BookModalProps> = ({ book, onClose, favorites, onToggleFavorite }) => {
  const [summary, setSummary] = useState('');
  const [summaryLoading, setSummaryLoading] = useState(true);
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null);
  const [chapterContent, setChapterContent] = useState<ChapterContent | null>(null);
  const [chapterLoading, setChapterLoading] = useState(false);

  const fetchSummary = useCallback(async () => {
    setSummaryLoading(true);
    const summaryText = await getBookSummary(book.name);
    setSummary(summaryText);
    setSummaryLoading(false);
  }, [book.name]);

  const fetchChapter = useCallback(async (chapter: number) => {
    setChapterLoading(true);
    setChapterContent(null);
    const content = await getChapter(book.name, chapter);
    setChapterContent(content);
    setChapterLoading(false);
  }, [book.name]);
  
  useEffect(() => {
    fetchSummary();
  }, [fetchSummary]);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  const handleChapterSelect = (chapter: number) => {
    setSelectedChapter(chapter);
    fetchChapter(chapter);
  }

  const chapters = Array.from({ length: book.chapters }, (_, i) => i + 1);

  const isFavorite = (verse: Verse) => {
      return favorites.some(f => f.reference === verse.reference);
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-light-bg dark:bg-netflix-dark text-light-text dark:text-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto scrollbar-hide relative animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-light-text dark:text-gray-400 dark:hover:text-white z-10">
          <CloseIcon />
        </button>
        <div className="relative aspect-video w-full">
            <img src={`https://picsum.photos/seed/${book.name.replace(/\s/g, '')}/1200/675`} alt={book.name} className="w-full h-full object-cover rounded-t-lg"/>
            <div className="absolute inset-0 bg-gradient-to-t from-light-bg dark:from-netflix-dark to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8">
                <h2 className="text-4xl font-bold">{book.name}</h2>
            </div>
        </div>

        <div className="p-8 space-y-6">
            <div>
                <h3 className="text-xl font-semibold mb-2 text-netflix-red">Resumo Cinematográfico</h3>
                {summaryLoading ? <Spinner/> : <p className="text-light-secondary dark:text-gray-300">{summary}</p>}
            </div>
            
            <div>
                <h3 className="text-xl font-semibold mb-2 text-netflix-red">Capítulos</h3>
                <div className="flex flex-wrap gap-2">
                    {chapters.map(chap => (
                        <button key={chap} onClick={() => handleChapterSelect(chap)} className={`w-12 h-12 flex items-center justify-center rounded bg-light-card dark:bg-zinc-800 hover:bg-gray-300 dark:hover:bg-zinc-700 transition-colors ${selectedChapter === chap ? 'bg-netflix-red text-white' : 'text-light-text dark:text-gray-300'}`}>
                            {chap}
                        </button>
                    ))}
                </div>
            </div>

            {selectedChapter && (
                <div className="border-t border-gray-200 dark:border-zinc-700 pt-6">
                    <h3 className="text-xl font-semibold mb-4 text-netflix-red">Leitura: {book.name} {selectedChapter}</h3>
                    {chapterLoading ? <Spinner/> : (
                        <div className="space-y-4 text-light-secondary dark:text-gray-300 max-h-96 overflow-y-auto pr-4">
                            {chapterContent?.verses.map(verse => {
                                const fav = isFavorite(verse);
                                return (
                                    <div key={verse.verse} className="flex items-start gap-2 hover:bg-black/5 dark:hover:bg-white/5 p-2 rounded transition-colors group">
                                        <button 
                                            onClick={() => onToggleFavorite(verse)}
                                            className={`mt-1 opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100 ${fav ? 'opacity-100 text-netflix-red' : 'text-gray-400 hover:text-netflix-red'}`}
                                            title={fav ? "Remover dos favoritos" : "Adicionar aos favoritos"}
                                        >
                                            {fav ? <HeartFilledIcon className="h-4 w-4" /> : <HeartIcon className="h-4 w-4" />}
                                        </button>
                                        <p className="flex-1">
                                            <sup className="font-bold text-gray-400 dark:text-gray-500 mr-1">{verse.verse}</sup>
                                            {verse.text}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            )}
        </div>
      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};