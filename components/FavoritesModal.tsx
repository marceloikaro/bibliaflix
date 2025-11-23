import React, { useEffect } from 'react';
import { CloseIcon, HeartFilledIcon } from './icons';
import type { Verse } from '../types';

interface FavoritesModalProps {
  favorites: Verse[];
  onToggleFavorite: (verse: Verse) => void;
  onClose: () => void;
}

export const FavoritesModal: React.FC<FavoritesModalProps> = ({ favorites, onToggleFavorite, onClose }) => {
    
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

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-light-bg dark:bg-netflix-dark text-light-text dark:text-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto scrollbar-hide relative animate-fade-in p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-light-text dark:text-gray-400 dark:hover:text-white z-10">
          <CloseIcon />
        </button>
        
        <div className="mt-4">
            <h2 className="text-2xl font-bold mb-6 text-netflix-red flex items-center gap-2">
                <HeartFilledIcon className="h-8 w-8" /> Minha Lista
            </h2>
            
            {favorites.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-lg text-light-secondary dark:text-gray-400">
                        Você ainda não marcou nenhum versículo como favorito.
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                        Toque no ícone de coração ao ler um capítulo para salvar aqui.
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {favorites.map((verse, index) => (
                        <div key={`${verse.reference}-${index}`} className="bg-light-card dark:bg-zinc-800 p-4 rounded-lg shadow transition-transform hover:scale-[1.01]">
                            <div className="flex justify-between items-start">
                                <div className="pr-4">
                                    <h3 className="text-lg font-bold mb-1 text-netflix-red">{verse.reference}</h3>
                                    <p className="italic text-light-secondary dark:text-gray-300">"{verse.text}"</p>
                                </div>
                                <button 
                                    onClick={() => onToggleFavorite(verse)}
                                    className="text-netflix-red hover:scale-110 transition-transform p-2"
                                    title="Remover dos favoritos"
                                >
                                    <HeartFilledIcon className="h-6 w-6" />
                                </button>
                            </div>
                        </div>
                    ))}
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