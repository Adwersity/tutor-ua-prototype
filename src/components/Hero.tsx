import { Search } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

export function Hero({ onGetStarted }: HeroProps) {
  return (
    <section id="home" className="bg-gradient-to-br from-lime-50 to-green-100 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-gray-900 mb-6">
            Знайдіть свого ідеального репетитора
          </h1>
          <p className="text-gray-700 mb-8">
            Навчайтесь онлайн з найкращими викладачами. Бронюйте уроки в зручний час та досягайте своїх цілей разом з професіоналами.
          </p>

          {/* Search Bar */}
          <div className="bg-white rounded-2xl shadow-lg p-2 flex flex-col sm:flex-row gap-2 mb-8">
            <div className="flex-1 flex items-center gap-2 px-4">
              <Search className="w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Предмет або ім'я викладача..."
                className="w-full py-3 outline-none text-gray-900"
              />
            </div>
            <button className="bg-lime-600 text-white px-8 py-3 rounded-xl hover:bg-lime-700 transition-colors">
              Знайти
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4">
              <div className="text-lime-700 mb-1">500+</div>
              <div className="text-gray-600">Репетиторів</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4">
              <div className="text-lime-700 mb-1">10,000+</div>
              <div className="text-gray-600">Студентів</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4">
              <div className="text-lime-700 mb-1">50+</div>
              <div className="text-gray-600">Предметів</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
