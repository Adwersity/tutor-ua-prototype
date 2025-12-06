import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-4 px-6 transition-colors ${
              isLogin
                ? 'bg-lime-600 text-white'
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
            }`}
          >
            Вхід
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-4 px-6 transition-colors ${
              !isLogin
                ? 'bg-lime-600 text-white'
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
            }`}
          >
            Реєстрація
          </button>
        </div>

        <div className="p-8 max-h-[calc(100vh-200px)] overflow-y-auto">
          {isLogin ? <LoginForm onSuccess={onClose} /> : <RegisterForm onSuccess={onClose} />}
        </div>

        <div className="px-8 pb-6 text-center text-gray-600">
          {isLogin ? (
            <>
              Ще не маєте акаунту?{' '}
              <button
                onClick={() => setIsLogin(false)}
                className="text-lime-700 hover:text-lime-800"
              >
                Зареєструйтесь
              </button>
            </>
          ) : (
            <>
              Вже маєте акаунт?{' '}
              <button
                onClick={() => setIsLogin(true)}
                className="text-lime-700 hover:text-lime-800"
              >
                Увійдіть
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
