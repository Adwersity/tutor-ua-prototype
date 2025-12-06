import { Star, MapPin, DollarSign } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface TutorsListProps {
  onBook: (tutor: any) => void;
}

export function TutorsList({ onBook }: TutorsListProps) {
  const tutors = [
    {
      id: 1,
      name: 'Олена Коваленко',
      subject: 'Англійська мова',
      rating: 4.9,
      reviews: 127,
      price: 350,
      image: 'https://images.unsplash.com/photo-1573496774379-b930dba17d8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5ndWFnZSUyMHRlYWNoZXIlMjB3b21hbnxlbnwxfHx8fDE3NjQxNzMzMjd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      experience: '8 років досвіду',
      location: 'Київ, Україна',
    },
    {
      id: 2,
      name: 'Андрій Мельник',
      subject: 'Математика',
      rating: 5.0,
      reviews: 89,
      price: 400,
      image: 'https://images.unsplash.com/photo-1511629091441-ee46146481b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRoJTIwdGVhY2hlciUyMG1hbGV8ZW58MXx8fHwxNzY0MTczMzI3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      experience: '10 років досвіду',
      location: 'Львів, Україна',
    },
    {
      id: 3,
      name: 'Марія Іванова',
      subject: 'Українська мова',
      rating: 4.8,
      reviews: 156,
      price: 300,
      image: 'https://images.unsplash.com/photo-1489278353717-f64c6ee8a4d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjB0ZWFjaGVyJTIwc21pbGluZ3xlbnwxfHx8fDE3NjQwNzQyMDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      experience: '6 років досвіду',
      location: 'Одеса, Україна',
    },
    {
      id: 4,
      name: 'Дмитро Петренко',
      subject: 'Фізика',
      rating: 4.7,
      reviews: 94,
      price: 380,
      image: 'https://images.unsplash.com/photo-1726226347716-43c040b7fa1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwb25saW5lJTIwdHV0b3J8ZW58MXx8fHwxNzY0MTczMzI2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      experience: '7 років досвіду',
      location: 'Харків, Україна',
    },
    {
      id: 5,
      name: 'Катерина Сидоренко',
      subject: 'Німецька мова',
      rating: 4.9,
      reviews: 112,
      price: 360,
      image: 'https://images.unsplash.com/photo-1752649935124-f5a7ac531a97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHRlYWNoZXIlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzY0MTA5NDI0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      experience: '9 років досвіду',
      location: 'Дніпро, Україна',
    },
    {
      id: 6,
      name: 'Ігор Шевченко',
      subject: 'Програмування',
      rating: 5.0,
      reviews: 203,
      price: 450,
      image: 'https://images.unsplash.com/photo-1759984782106-4b56d0aa05b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwbGVhcm5pbmclMjBvbmxpbmV8ZW58MXx8fHwxNzY0MTczMzI2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      experience: '12 років досвіду',
      location: 'Київ, Україна',
    },
  ];

  return (
    <section id="tutors" className="py-20 px-4 bg-gradient-to-b from-white to-lime-50/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-gray-900 mb-4">
            Наші репетитори
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Обирайте з сотень кваліфікованих викладачів
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tutors.map((tutor) => (
            <div
              key={tutor.id}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={tutor.image}
                  alt={tutor.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-gray-900">{tutor.rating}</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-gray-900 mb-1">{tutor.name}</h3>
                <p className="text-lime-700 mb-3">{tutor.subject}</p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{tutor.location}</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-600">
                    <span>{tutor.experience}</span>
                    <span className="text-gray-500">({tutor.reviews} відгуків)</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-1">
                    <span className="text-gray-900">{tutor.price} ₴</span>
                    <span className="text-gray-500">/урок</span>
                  </div>
                  <button
                    onClick={() => onBook(tutor)}
                    className="bg-lime-600 text-white px-6 py-2 rounded-lg hover:bg-lime-700 transition-colors"
                  >
                    Забронювати
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="border-2 border-lime-600 text-lime-700 px-8 py-3 rounded-lg hover:bg-lime-50 transition-colors">
            Показати більше репетиторів
          </button>
        </div>
      </div>
    </section>
  );
}
