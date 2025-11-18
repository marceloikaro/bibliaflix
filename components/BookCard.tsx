import React from 'react';
import type { Book } from '../types';

interface BookCardProps {
  book: Book;
  onSelectBook: (book: Book) => void;
  seed: string;
}

export const BookCard: React.FC<BookCardProps> = ({ book, onSelectBook, seed }) => {
  return (
    <div 
      className="group flex-shrink-0 w-40 md:w-48 lg:w-56 cursor-pointer"
      onClick={() => onSelectBook(book)}
    >
      <div className="relative aspect-[2/3] rounded-md overflow-hidden bg-light-card dark:bg-zinc-800 shadow-lg transition-transform duration-300 ease-in-out group-hover:scale-105">
        <img
          src={`https://picsum.photos/seed/${seed}/400/600`}
          alt={`Capa para ${book.name}`}
          className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-80"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
        <div className="absolute bottom-0 left-0 p-2 md:p-3">
          <h3 className="text-white font-bold text-sm md:text-base">{book.name}</h3>
        </div>
      </div>
    </div>
  );
};
