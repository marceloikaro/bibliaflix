import React from 'react';
import type { Book } from '../types';
import { BookCard } from './BookCard';

interface BookCarouselProps {
  title: string;
  books: Book[];
  onSelectBook: (book: Book) => void;
}

export const BookCarousel: React.FC<BookCarouselProps> = ({ title, books, onSelectBook }) => {
  return (
    <div className="space-y-2 md:space-y-4">
      <h2 className="text-xl md:text-2xl font-bold text-light-text dark:text-gray-200">{title}</h2>
      <div className="flex overflow-x-auto space-x-4 pb-4 scrollbar-hide">
        {books.map((book, index) => (
          <BookCard 
            key={book.name} 
            book={book} 
            onSelectBook={onSelectBook}
            seed={`${title.replace(/\s/g, '')}-${index}`}
          />
        ))}
      </div>
    </div>
  );
};

// Utilitário customizado scrollbar-hide, já que o Tailwind não o possui por padrão sem plugins
const style = document.createElement('style');
style.innerHTML = `
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`;
document.head.appendChild(style);
