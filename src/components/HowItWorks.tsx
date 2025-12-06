import { UserPlus, Search, Calendar, Video } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      icon: UserPlus,
      title: 'Зареєструйтесь',
      description: 'Створіть безкоштовний обліковий запис за 1 хвилину',
      number: '01',
    },
    {
      icon: Search,
      title: 'Знайдіть репетитора',
      description: 'Обирайте з сотень перевірених викладачів',
      number: '02',
    },
    {
      icon: Calendar,
      title: 'Забронюйте урок',
      description: 'Оберіть зручний час та підтвердіть бронювання',
      number: '03',
    },
    {
      icon: Video,
      title: 'Почніть навчання',
      description: 'Підключайтесь до уроку онлайн та досягайте цілей',
      number: '04',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-gray-900 mb-4">
            Як це працює
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Почніть своє навчання за 4 простих кроки
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-gradient-to-br from-lime-50 to-green-50 p-8 rounded-xl text-center">
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-lime-600 text-white rounded-full flex items-center justify-center shadow-lg">
                  {step.number}
                </div>
                
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <step.icon className="w-8 h-8 text-lime-600" />
                </div>
                
                <h3 className="text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-lime-200" />
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="bg-lime-600 text-white px-10 py-4 rounded-lg hover:bg-lime-700 transition-colors">
            Розпочати зараз
          </button>
        </div>
      </div>
    </section>
  );
}
