import { useState } from 'react';
import { Search, Filter, Star, MapPin, DollarSign, Calendar, Clock } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { BookingModal } from '../components/BookingModal';

export function SearchAndBooking() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedPriceRange, setSelectedPriceRange] = useState('');
  const [selectedRating, setSelectedRating] = useState('');
  const [bookingModalData, setBookingModalData] = useState<{
    isOpen: boolean;
    tutor?: any;
  }>({ isOpen: false });

  const subjects = ['Всі предмети', 'Англійська мова', 'Математика', 'Українська мова', 'Фізика', 'Німецька мова', 'Програмування'];
  const priceRanges = ['Всі ціни', 'До 300 ₴', '300-400 ₴', '400-500 ₴', 'Понад 500 ₴'];
  const ratings = ['Всі рейтинги', '4.5+', '4.7+', '4.9+', '5.0'];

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

  const handleBook = (tutor: any) => {
    setBookingModalData({ isOpen: true, tutor });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Пошук та бронювання репетиторів</h1>
          
          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Пошук за ім'ям, предметом або містом..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700 font-medium">Фільтри:</span>
            </div>
            
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
            >
              {subjects.map((subject) => (
                <option key={subject} value={subject === 'Всі предмети' ? '' : subject}>
                  {subject}
                </option>
              ))}
            </select>

            <select
              value={selectedPriceRange}
              onChange={(e) => setSelectedPriceRange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
            >
              {priceRanges.map((range) => (
                <option key={range} value={range === 'Всі ціни' ? '' : range}>
                  {range}
                </option>
              ))}
            </select>

            <select
              value={selectedRating}
              onChange={(e) => setSelectedRating(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
            >
              {ratings.map((rating) => (
                <option key={rating} value={rating === 'Всі рейтинги' ? '' : rating}>
                  {rating}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-gray-600">
            Знайдено <span className="font-semibold text-gray-900">{tutors.length}</span> репетиторів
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
                <h3 className="text-gray-900 mb-1 font-semibold">{tutor.name}</h3>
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
                    <DollarSign className="w-4 h-4 text-lime-600" />
                    <span className="text-gray-900 font-semibold">{tutor.price} ₴</span>
                    <span className="text-gray-500">/урок</span>
                  </div>
                  <button
                    onClick={() => handleBook(tutor)}
                    className="bg-lime-600 text-white px-6 py-2 rounded-lg hover:bg-lime-700 transition-colors"
                  >
                    Забронювати
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BookingModal
        isOpen={bookingModalData.isOpen}
        tutor={bookingModalData.tutor}
        onClose={() => setBookingModalData({ isOpen: false })}
      />
    </div>
  );
}

