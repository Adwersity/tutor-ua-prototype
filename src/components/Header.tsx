import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Menu, User } from 'lucide-react';

interface HeaderProps {
  onLoginClick: () => void;
}

export function Header({ onLoginClick }: HeaderProps) {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-lime-500 to-green-600 rounded-lg flex items-center justify-center text-white">
            <BookOpen className="w-6 h-6" />
          </div>
          <span className="text-gray-900 font-semibold">Tutor.ua</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className={`transition-colors ${
              isActive('/') ? 'text-lime-700 font-semibold' : 'text-gray-600 hover:text-lime-700'
            }`}
          >
            Головна
          </Link>
          <Link
            to="/search"
            className={`transition-colors ${
              isActive('/search') ? 'text-lime-700 font-semibold' : 'text-gray-600 hover:text-lime-700'
            }`}
          >
            Пошук та бронювання
          </Link>
          <div className="relative group">
            <button className="flex items-center gap-1 text-gray-600 hover:text-lime-700 transition-colors">
              Мій розклад
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <Link
                to="/student/schedule"
                className={`block px-4 py-2 hover:bg-lime-50 transition-colors ${
                  isActive('/student/schedule') ? 'text-lime-700 font-semibold bg-lime-50' : 'text-gray-700'
                }`}
              >
                Розклад учня
              </Link>
              <Link
                to="/teacher/schedule"
                className={`block px-4 py-2 hover:bg-lime-50 transition-colors ${
                  isActive('/teacher/schedule') ? 'text-lime-700 font-semibold bg-lime-50' : 'text-gray-700'
                }`}
              >
                Розклад викладача
              </Link>
            </div>
          </div>
          <Link
            to="/admin"
            className={`transition-colors ${
              isActive('/admin') ? 'text-lime-700 font-semibold' : 'text-gray-600 hover:text-lime-700'
            }`}
          >
            Адмін панель
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={onLoginClick}
            className="bg-lime-600 text-white px-6 py-2 rounded-lg hover:bg-lime-700 transition-colors flex items-center gap-2"
          >
            <User className="w-4 h-4" />
            <span className="hidden sm:inline">Увійти</span>
          </button>
          <button className="md:hidden p-2 text-gray-600 hover:text-gray-900">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
