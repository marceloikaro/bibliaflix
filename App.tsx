import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Hero } from './components/Hero';
import { BookCarousel } from './components/BookCarousel';
import { BookModal } from './components/BookModal';
import { ApkModal } from './components/ApkModal';
import { SearchModal } from './components/SearchModal';
import { FavoritesModal } from './components/FavoritesModal'; // Importando o novo modal
import { ThemeToggle } from './components/ThemeToggle';
import { DownloadIcon, SearchIcon, HeartIcon } from './components/icons'; // Importando HeartIcon
import { getVerseOfTheDayReference } from './services/geminiService';
import { getVerse } from './services/bibleService';
import { CATEGORIES, BIBLE_BOOKS } from './constants';
import type { Book, Verse } from './types';

const App: React.FC = () => {
  const [verseOfTheDay, setVerseOfTheDay] = useState<Verse | null>(null);
  const [verseLoading, setVerseLoading] = useState<boolean>(true);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isApkModalOpen, setIsApkModalOpen] = useState(false);
  
  // Search State
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResult, setSearchResult] = useState<Verse | null>(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Favorites State
  const [favorites, setFavorites] = useState<Verse[]>(() => {
    try {
        const saved = localStorage.getItem('bibleflix-favorites');
        return saved ? JSON.parse(saved) : [];
    } catch (error) {
        console.error("Erro ao carregar favoritos:", error);
        return [];
    }
  });
  const [isFavoritesModalOpen, setIsFavoritesModalOpen] = useState(false);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = localStorage.getItem('bibleflix-theme');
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

  // Persist favorites when changed
  useEffect(() => {
      localStorage.setItem('bibleflix-favorites', JSON.stringify(favorites));
  }, [favorites]);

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
      const fallbackVerse = await getVerse("João 3:16");
      setVerseOfTheDay(fallbackVerse);
    } finally {
      setVerseLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchVerseOfTheDay();
  }, []);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
        searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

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

  const toggleSearch = () => {
      setIsSearchOpen(!isSearchOpen);
      if (!isSearchOpen) {
          setSearchQuery('');
      }
  };

  const handleSearchSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!searchQuery.trim()) return;

      const foundBook = BIBLE_BOOKS.find(
          book => book.name.toLowerCase() === searchQuery.trim().toLowerCase() || 
                  book.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
      );

      if (foundBook && searchQuery.trim().length > 3) {
          setSelectedBook(foundBook);
          setSearchQuery('');
          setIsSearchOpen(false);
          return;
      }

      setIsSearchModalOpen(true);
      setSearchLoading(true);
      setSearchError(null);
      setSearchResult(null);

      try {
          const data = await getVerse(searchQuery);
          if (!data.text) {
              throw new Error("Versículo não encontrado");
          }
          setSearchResult(data);
      } catch (error) {
          console.error("Erro na busca:", error);
          setSearchError("Não conseguimos encontrar o versículo ou livro solicitado. Verifique a grafia (ex: João 3:16).");
      } finally {
          setSearchLoading(false);
          setIsSearchOpen(false);
          setSearchQuery('');
      }
  };

  const handleCloseSearchModal = () => {
      setIsSearchModalOpen(false);
  };

  // Favorites Logic
  const toggleFavorite = (verse: Verse) => {
      const exists = favorites.some(f => f.reference === verse.reference);
      if (exists) {
          setFavorites(prev => prev.filter(f => f.reference !== verse.reference));
      } else {
          setFavorites(prev => [...prev, verse]);
      }
  };

  const isFavorite = (verse: Verse) => {
      return favorites.some(f => f.reference === verse.reference);
  };

  return (
    <div className="bg-light-bg dark:bg-netflix-dark min-h-screen text-light-text dark:text-white transition-colors duration-300">
      <header className="absolute top-0 left-0 p-4 md:p-8 z-20 flex items-center justify-between w-full">
        <h1 className="text-2xl md:text-5xl font-bold text-netflix-red tracking-wider mr-4">BIBLEFLIX</h1>
        
        <div className="flex items-center gap-2 md:gap-4">
            <form onSubmit={handleSearchSubmit} className={`flex items-center transition-all duration-300 ${isSearchOpen ? 'bg-black/50 border border-white/30' : 'bg-transparent'} rounded-full px-2 py-1`}>
                <button 
                    type="button" 
                    onClick={toggleSearch}
                    className="p-2 rounded-full text-light-secondary dark:text-gray-200 hover:text-netflix-red transition-colors"
                    aria-label="Pesquisar"
                >
                    <SearchIcon className="h-5 w-5 md:h-6 md:w-6" />
                </button>
                <input 
                    ref={searchInputRef}
                    type="text" 
                    placeholder="Livro ou Versículo (ex: João 3:16)" 
                    className={`bg-transparent border-none outline-none text-white placeholder-gray-400 transition-all duration-300 ${isSearchOpen ? 'w-40 md:w-64 px-2' : 'w-0 overflow-hidden'}`}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </form>

            <div className="flex items-center gap-2">
                {/* Favorites Button */}
                <button
                    onClick={() => setIsFavoritesModalOpen(true)}
                    className="p-2 rounded-full text-light-secondary hover:text-light-text dark:text-gray-400 dark:hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-light-bg dark:focus:ring-offset-netflix-dark focus:ring-netflix-red transition-colors duration-200"
                    aria-label="Meus Favoritos"
                    title="Meus Favoritos"
                >
                    <HeartIcon />
                </button>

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

      {selectedBook && (
        <BookModal 
            book={selectedBook} 
            onClose={handleCloseModal} 
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
        />
      )}
      
      {isApkModalOpen && <ApkModal onClose={handleCloseApkModal} />}
      
      {isSearchModalOpen && (
        <SearchModal 
            onClose={handleCloseSearchModal} 
            loading={searchLoading} 
            result={searchResult} 
            error={searchError} 
            isFavorite={searchResult ? isFavorite(searchResult) : false}
            onToggleFavorite={searchResult ? () => toggleFavorite(searchResult) : undefined}
        />
      )}

      {isFavoritesModalOpen && (
          <FavoritesModal 
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onClose={() => setIsFavoritesModalOpen(false)}
          />
      )}
    </div>
  );
};

export default App;