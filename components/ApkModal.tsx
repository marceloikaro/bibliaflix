import React, { useEffect } from 'react';
import { CloseIcon, AndroidIcon, AppleIcon, ShareIcon, MenuIcon } from './icons';

interface ApkModalProps {
  onClose: () => void;
}

export const ApkModal: React.FC<ApkModalProps> = ({ onClose }) => {
    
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
        className="bg-light-bg dark:bg-netflix-dark text-light-text dark:text-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto scrollbar-hide relative animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-light-text dark:text-gray-400 dark:hover:text-white z-10">
          <CloseIcon />
        </button>
        
        <div className="p-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-netflix-red">Instale o BibleFlix</h2>
            <p className="text-light-secondary dark:text-gray-300 mb-6">
                Para uma experiência mais rápida e integrada, adicione o BibleFlix à sua tela inicial. Ele funcionará como um aplicativo normal.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Android Instructions */}
                <div className="bg-light-card dark:bg-zinc-800 p-6 rounded-lg">
                    <div className="flex items-center gap-4 mb-4">
                        <AndroidIcon />
                        <h3 className="text-xl font-bold">Android (Chrome)</h3>
                    </div>
                    <ol className="list-decimal list-inside space-y-2 text-light-secondary dark:text-gray-400">
                        <li>Toque no botão de menu <MenuIcon className="h-5 w-5 inline-block align-middle" /> no canto superior direito.</li>
                        <li>Selecione <strong>"Instalar aplicativo"</strong> ou <strong>"Adicionar à tela inicial"</strong>.</li>
                        <li>Siga as instruções para confirmar.</li>
                    </ol>
                </div>

                {/* iOS Instructions */}
                <div className="bg-light-card dark:bg-zinc-800 p-6 rounded-lg">
                    <div className="flex items-center gap-4 mb-4">
                        <AppleIcon />
                        <h3 className="text-xl font-bold">iOS (Safari)</h3>
                    </div>
                     <ol className="list-decimal list-inside space-y-2 text-light-secondary dark:text-gray-400">
                        <li>Toque no ícone de compartilhamento <ShareIcon className="h-5 w-5 inline-block align-middle" /> na barra de menu.</li>
                        <li>Role para baixo e selecione <strong>"Adicionar à Tela de Início"</strong>.</li>
                        <li>Confirme o nome e toque em <strong>"Adicionar"</strong>.</li>
                    </ol>
                </div>
            </div>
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
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};
