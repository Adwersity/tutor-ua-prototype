import { Video, Calendar, Shield, Star, Globe, Clock } from 'lucide-react';

export function Features() {
  const features = [
    {
      icon: Video,
      title: 'Онлайн навчання',
      description: 'Вчіться з будь-якої точки світу через відеозв\'язок',
    },
    {
      icon: Calendar,
      title: 'Гнучкий розклад',
      description: 'Обирайте зручний час для занять',
    },
    {
      icon: Shield,
      title: 'Перевірені викладачі',
      description: 'Всі репетитори проходять ретельну перевірку',
    },
    {
      icon: Star,
      title: 'Рейтинги та відгуки',
      description: 'Читайте реальні відгуки інших студентів',
    },
    {
      icon: Globe,
      title: 'Різні мови',
      description: 'Викладачі з усього світу та різні мови навчання',
    },
    {
      icon: Clock,
      title: 'Миттєве бронювання',
      description: 'Забронюйте урок за кілька кліків',
    },
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-gray-900 mb-4">
            Чому обирають нас
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Ми створили найкращу платформу для онлайн навчання з професійними репетиторами
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-lime-50 to-green-50 p-8 rounded-xl hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 bg-lime-600 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
