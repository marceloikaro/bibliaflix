import React, { useEffect } from 'react';
import { CloseIcon, HeartIcon, HeartFilledIcon } from './icons';
import { Spinner } from './Spinner';
import type { Verse } from '../types';

interface SearchModalProps {
  onClose: () => void;
  loading: boolean;
  result: Verse | null;
  error: string | null;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ onClose, loading, result, error, isFavorite, onToggleFavorite }) => {
    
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
        className="bg-light-bg dark:bg-netflix-dark text-light-text dark:text-white rounded-lg w-full max-w-lg max-h-[90vh] overflow-y-auto scrollbar-hide relative animate-fade-in p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-light-text dark:text-gray-400 dark:hover:text-white z-10">
          <CloseIcon />
        </button>
        
        <div className="mt-4">
            <h2 className="text-2xl font-bold mb-4 text-netflix-red">Resultado da Pesquisa</h2>
            
            {loading ? (
                <div className="flex justify-center items-center h-32">
                    <Spinner />
                </div>
            ) : error ? (
                <div className="text-center py-8">
                    <p className="text-lg text-light-secondary dark:text-gray-400">{error}</p>
                </div>
            ) : result ? (
                <div className="bg-light-card dark:bg-zinc-800 p-6 rounded-lg shadow-lg relative">
                    <div className="flex justify-between items-start mb-2 border-b border-gray-200 dark:border-zinc-700 pb-2">
                        <h3 className="text-xl font-bold">{result.bookname} {result.chapter}:{result.verse}</h3>
                        
                        {onToggleFavorite && (
                            <button 
                                onClick={onToggleFavorite}
                                className={`transition-transform hover:scale-110 ${isFavorite ? 'text-netflix-red' : 'text-gray-400 hover:text-netflix-red'}`}
                                title={isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
                            >
                                {isFavorite ? <HeartFilledIcon className="h-6 w-6" /> : <HeartIcon className="h-6 w-6" />}
                            </button>
                        )}
                    </div>
                    
                    <p className="text-lg italic leading-relaxed">"{result.text}"</p>
                    <p className="mt-4 text-sm text-light-secondary dark:text-gray-400 text-right">{result.reference}</p>
                </div>
            ) : (
                <p className="text-center text-gray-500">Nenhum resultado encontrado.</p>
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