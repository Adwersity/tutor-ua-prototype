import { useState } from 'react';
import { Calendar, Clock, BookOpen, Video, MapPin, Phone, Mail, Star, Download, Filter, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface Booking {
  id: string;
  tutorName: string;
  tutorImage?: string;
  subject: string;
  date: string;
  day: string;
  time: string;
  duration: number;
  price: number;
  status: 'upcoming' | 'completed' | 'cancelled';
  tutorEmail?: string;
  tutorPhone?: string;
  location?: string;
  rating?: number;
  notes?: string;
}

export function StudentSchedule() {
  const [filterStatus, setFilterStatus] = useState<'all' | 'upcoming' | 'completed' | 'cancelled'>('all');
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: '1',
      tutorName: 'Олена Коваленко',
      tutorImage: 'https://images.unsplash.com/photo-1573496774379-b930dba17d8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5ndWFnZSUyMHRlYWNoZXIlMjB3b21hbnxlbnwxfHx8fDE3NjQxNzMzMjd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      subject: 'Англійська мова',
      date: '2024-01-22',
      day: 'Понеділок',
      time: '10:00',
      duration: 60,
      price: 350,
      status: 'upcoming',
      tutorEmail: 'olena@example.com',
      tutorPhone: '+380501234567',
      location: 'Онлайн',
      rating: 4.9,
    },
    {
      id: '2',
      tutorName: 'Андрій Мельник',
      tutorImage: 'https://images.unsplash.com/photo-1511629091441-ee46146481b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRoJTIwdGVhY2hlciUyMG1hbGV8ZW58MXx8fHwxNzY0MTczMzI3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      subject: 'Математика',
      date: '2024-01-23',
      day: 'Вівторок',
      time: '14:00',
      duration: 90,
      price: 400,
      status: 'upcoming',
      tutorEmail: 'andrii@example.com',
      tutorPhone: '+380501234568',
      location: 'Онлайн',
      rating: 5.0,
    },
    {
      id: '3',
      tutorName: 'Марія Іванова',
      tutorImage: 'https://images.unsplash.com/photo-1489278353717-f64c6ee8a4d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjB0ZWFjaGVyJTIwc21pbGluZ3xlbnwxfHx8fDE3NjQwNzQyMDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      subject: 'Українська мова',
      date: '2024-01-20',
      day: 'Середа',
      time: '16:00',
      duration: 60,
      price: 300,
      status: 'completed',
      tutorEmail: 'maria@example.com',
      tutorPhone: '+380501234569',
      location: 'Онлайн',
      rating: 4.8,
    },
    {
      id: '4',
      tutorName: 'Ігор Шевченко',
      tutorImage: 'https://images.unsplash.com/photo-1759984782106-4b56d0aa05b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwbGVhcm5pbmclMjBvbmxpbmV8ZW58MXx8fHwxNzY0MTczMzI2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      subject: 'Програмування',
      date: '2024-01-19',
      day: 'П\'ятниця',
      time: '17:00',
      duration: 90,
      price: 450,
      status: 'completed',
      tutorEmail: 'ihor@example.com',
      tutorPhone: '+380501234570',
      location: 'Онлайн',
      rating: 5.0,
    },
  ]);

  const filteredBookings = filterStatus === 'all' 
    ? bookings 
    : bookings.filter(booking => booking.status === filterStatus);

  const upcomingBookings = bookings.filter(b => b.status === 'upcoming');
  const completedBookings = bookings.filter(b => b.status === 'completed');

  const handleCancelBooking = (id: string) => {
    if (confirm('Ви впевнені, що хочете скасувати цей урок?')) {
      setBookings(bookings.map(booking => 
        booking.id === id ? { ...booking, status: 'cancelled' } : booking
      ));
    }
  };

  const handleJoinLesson = (booking: Booking) => {
    alert(`Підключення до уроку з ${booking.tutorName}...\n\nДата: ${booking.date}\nЧас: ${booking.time}`);
  };

  const handleExportSchedule = () => {
    const csv = [
      ['Дата', 'День', 'Час', 'Викладач', 'Предмет', 'Тривалість (хв)', 'Ціна', 'Статус'].join(','),
      ...bookings.map(booking => [
        booking.date,
        booking.day,
        booking.time,
        booking.tutorName,
        booking.subject,
        booking.duration,
        booking.price,
        booking.status === 'upcoming' ? 'Майбутній' : booking.status === 'completed' ? 'Завершено' : 'Скасовано',
      ].join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `мої_уроки_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'Майбутній';
      case 'completed':
        return 'Завершено';
      case 'cancelled':
        return 'Скасовано';
      default:
        return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'upcoming':
        return <AlertCircle className="w-4 h-4" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Мій розклад уроків</h1>
              <p className="text-gray-600">Переглядайте та керуйте своїми заброньованими уроками</p>
            </div>
            <button
              onClick={handleExportSchedule}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Download className="w-4 h-4" />
              Експорт
            </button>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Майбутні уроки</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {upcomingBookings.length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Завершені уроки</p>
                  <p className="text-2xl font-bold text-green-600">
                    {completedBookings.length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Всього уроків</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {bookings.length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-gray-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Filter */}
          <div className="flex items-center gap-3 mb-4">
            <Filter className="w-4 h-4 text-gray-600" />
            <span className="text-gray-700 font-medium">Фільтр:</span>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
            >
              <option value="all">Всі</option>
              <option value="upcoming">Майбутні</option>
              <option value="completed">Завершені</option>
              <option value="cancelled">Скасовані</option>
            </select>
          </div>
        </div>

        {/* Bookings List */}
        <div className="space-y-4">
          {filteredBookings.length === 0 ? (
            <div className="bg-white rounded-xl p-12 text-center shadow-sm">
              <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-600 text-lg mb-2">Немає уроків</p>
              <p className="text-gray-500">Забронюйте свій перший урок у розділі "Пошук та бронювання"</p>
            </div>
          ) : (
            filteredBookings.map((booking) => (
              <div
                key={booking.id}
                className={`bg-white rounded-xl p-6 shadow-sm border-2 ${getStatusColor(booking.status)}`}
              >
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Tutor Info */}
                  <div className="flex gap-4 flex-1">
                    {booking.tutorImage && (
                      <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                        <ImageWithFallback
                          src={booking.tutorImage}
                          alt={booking.tutorName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-1">
                            {booking.tutorName}
                          </h3>
                          <p className="text-lime-700 font-medium mb-2">{booking.subject}</p>
                          {booking.rating && (
                            <div className="flex items-center gap-1 mb-2">
                              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                              <span className="text-sm text-gray-600">{booking.rating}</span>
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/50">
                          {getStatusIcon(booking.status)}
                          <span className="text-sm font-medium">
                            {getStatusText(booking.status)}
                          </span>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4 mt-4">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Calendar className="w-4 h-4" />
                          <span>{booking.day}, {booking.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Clock className="w-4 h-4" />
                          <span>{booking.time} ({booking.duration} хв)</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="w-4 h-4" />
                          <span>{booking.location || 'Онлайн'}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <span className="font-semibold text-gray-900">{booking.price} ₴</span>
                        </div>
                      </div>

                      {/* Contact Info */}
                      {(booking.tutorEmail || booking.tutorPhone) && (
                        <div className="flex gap-4 mt-4 pt-4 border-t border-gray-200">
                          {booking.tutorEmail && (
                            <a
                              href={`mailto:${booking.tutorEmail}`}
                              className="flex items-center gap-2 text-sm text-lime-600 hover:text-lime-700"
                            >
                              <Mail className="w-4 h-4" />
                              {booking.tutorEmail}
                            </a>
                          )}
                          {booking.tutorPhone && (
                            <a
                              href={`tel:${booking.tutorPhone}`}
                              className="flex items-center gap-2 text-sm text-lime-600 hover:text-lime-700"
                            >
                              <Phone className="w-4 h-4" />
                              {booking.tutorPhone}
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2 md:w-48">
                    {booking.status === 'upcoming' && (
                      <>
                        <button
                          onClick={() => handleJoinLesson(booking)}
                          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-lime-600 text-white rounded-lg hover:bg-lime-700 transition-colors"
                        >
                          <Video className="w-4 h-4" />
                          Приєднатися до уроку
                        </button>
                        <button
                          onClick={() => handleCancelBooking(booking.id)}
                          className="w-full px-4 py-2 border-2 border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition-colors"
                        >
                          Скасувати урок
                        </button>
                      </>
                    )}
                    {booking.status === 'completed' && (
                      <div className="space-y-2">
                        <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                          Залишити відгук
                        </button>
                        <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                          Забронювати ще раз
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

