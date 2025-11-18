import React, { useState, useEffect, useCallback } from 'react';
import { Hero } from './components/Hero';
import { BookCarousel } from './components/BookCarousel';
import { BookModal } from './components/BookModal';
import { ApkModal } from './components/ApkModal';
import { ThemeToggle } from './components/ThemeToggle';
import { DownloadIcon } from './components/icons';
import { getVerseOfTheDayReference } from './services/geminiService';
import { getVerse } from './services/bibleService';
import { CATEGORIES, BIBLE_BOOKS } from './constants';
import type { Book, Verse } from './types';

const App: React.FC = () => {
  const [verseOfTheDay, setVerseOfTheDay] = useState<Verse | null>(null);
  const [verseLoading, setVerseLoading] = useState<boolean>(true);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isApkModalOpen, setIsApkModalOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = localStorage.getItem('bibleflix-theme');
    // Verifica tema salvo ou preferência de SO do usuário, padrão para escuro
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light';
    }
    return 'dark';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    const isDark = theme === 'dark';
    root.classList.toggle('dark', isDark);
    root.classList.toggle('light', !isDark);
    localStorage.setItem('bibleflix-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const fetchVerseOfTheDay = useCallback(async () => {
    try {
      setVerseLoading(true);
      const reference = await getVerseOfTheDayReference();
      const verseData = await getVerse(reference);
      setVerseOfTheDay(verseData);
    } catch (error) {
      console.error("Erro ao buscar o versículo do dia:", error);
      // Versículo de fallback em caso de erro na API
      const fallbackVerse = await getVerse("João 3:16");
      setVerseOfTheDay(fallbackVerse);
    } finally {
      setVerseLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchVerseOfTheDay();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectBook = (book: Book) => {
    setSelectedBook(book);
  };

  const handleCloseModal = () => {
    setSelectedBook(null);
  };

  const handleOpenApkModal = () => {
    setIsApkModalOpen(true);
  };

  const handleCloseApkModal = () => {
    setIsApkModalOpen(false);
  };

  return (
    <div className="bg-light-bg dark:bg-netflix-dark min-h-screen text-light-text dark:text-white transition-colors duration-300">
      <header className="absolute top-0 left-0 p-4 md:p-8 z-20 flex items-center justify-between w-full">
        <h1 className="text-3xl md:text-5xl font-bold text-netflix-red tracking-wider">BIBLEFLIX</h1>
        <div className="flex items-center gap-2">
            <button
              onClick={handleOpenApkModal}
              className="p-2 rounded-full text-light-secondary hover:text-light-text dark:text-gray-400 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-light-bg dark:focus:ring-offset-netflix-dark focus:ring-netflix-red transition-colors duration-200"
              aria-label="Instalar aplicativo"
              title="Instalar aplicativo"
            >
                <DownloadIcon />
            </button>
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
      </header>
      
      <main className="overflow-x-hidden">
        <Hero verse={verseOfTheDay} loading={verseLoading} />
        <div className="py-4 md:py-8 space-y-8 md:space-y-12 -mt-20 md:-mt-40 relative z-10 px-4 md:px-8 lg:px-12">
          {CATEGORIES.map(category => (
            <BookCarousel
              key={category}
              title={category}
              books={BIBLE_BOOKS.filter(book => book.category === category)}
              onSelectBook={handleSelectBook}
            />
          ))}
        </div>
      </main>

      {selectedBook && <BookModal book={selectedBook} onClose={handleCloseModal} />}
      {isApkModalOpen && <ApkModal onClose={handleCloseApkModal} />}
    </div>
  );
};

export default App;