import { BookOpen, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-gray-300 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-lime-500 to-green-600 rounded-lg flex items-center justify-center text-white">
                <BookOpen className="w-6 h-6" />
              </div>
              <span className="text-white">Tutor.ua</span>
            </div>
            <p className="text-gray-400">
              Найкраща платформа для онлайн навчання з професійними репетиторами
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white mb-4">Посилання</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="hover:text-lime-400 transition-colors">
                  Головна
                </a>
              </li>
              <li>
                <a href="#tutors" className="hover:text-lime-400 transition-colors">
                  Репетитори
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-lime-400 transition-colors">
                  Як це працює
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-lime-400 transition-colors">
                  Про нас
                </a>
              </li>
            </ul>
          </div>

          {/* For Tutors */}
          <div>
            <h4 className="text-white mb-4">Для репетиторів</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-lime-400 transition-colors">
                  Стати репетитором
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-lime-400 transition-colors">
                  Умови співпраці
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-lime-400 transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-lime-400 transition-colors">
                  Підтримка
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white mb-4">Контакти</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-lime-400" />
                <span>info@tutor.ua</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-lime-400" />
                <span>+380 (44) 123-45-67</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-lime-400" />
                <span>Київ, Україна</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2025 EduConnect. Всі права захищені.</p>
        </div>
      </div>
    </footer>
  );
}
