import React from 'react';
import type { Verse } from '../types';
import { Spinner } from './Spinner';

interface HeroProps {
  verse: Verse | null;
  loading: boolean;
}

export const Hero: React.FC<HeroProps> = ({ verse, loading }) => {
  return (
    <div className="relative h-[60vh] md:h-[80vh] w-full">
      <div className="absolute inset-0 bg-gradient-to-t from-light-bg dark:from-netflix-dark via-transparent to-transparent z-10"></div>
      <img
        src="https://picsum.photos/seed/bible/1920/1080"
        alt="Paisagem inspiradora"
        className="w-full h-full object-cover"
      />
      <div className="absolute bottom-0 left-0 p-4 md:p-8 lg:p-12 z-20 w-full md:w-2/3 lg:w-1/2">
        {loading ? (
          <div className="flex items-center space-x-4">
            <Spinner />
            <p className="text-xl text-light-secondary dark:text-gray-300">Carregando inspiração diária...</p>
          </div>
        ) : verse ? (
          <>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold leading-tight shadow-lg text-light-text dark:text-white">Versículo do Dia</h2>
            <p className="mt-4 text-lg md:text-xl italic text-light-secondary dark:text-gray-200">"{verse.text}"</p>
            <p className="mt-2 text-md md:text-lg font-semibold text-gray-500 dark:text-gray-400">{verse.reference}</p>
          </>
        ) : (
          <p>Não foi possível carregar o versículo do dia.</p>
        )}
      </div>
       <div className="absolute inset-0 bg-black opacity-40"></div>
    </div>
  );
};
