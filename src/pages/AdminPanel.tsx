import { useState } from 'react';
import { Users, BookOpen, Calendar, DollarSign, TrendingUp, Settings, Shield, BarChart3, UserPlus, FileText, AlertCircle } from 'lucide-react';

interface StatCard {
  title: string;
  value: string;
  change: string;
  icon: any;
  color: string;
}

export function AdminPanel() {
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'tutors' | 'bookings' | 'settings'>('overview');

  const stats: StatCard[] = [
    {
      title: 'Загалом користувачів',
      value: '1,234',
      change: '+12% за місяць',
      icon: Users,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Активних репетиторів',
      value: '89',
      change: '+5 нових',
      icon: BookOpen,
      color: 'bg-green-100 text-green-600',
    },
    {
      title: 'Бронювань сьогодні',
      value: '156',
      change: '+23% від вчора',
      icon: Calendar,
      color: 'bg-purple-100 text-purple-600',
    },
    {
      title: 'Дохід за місяць',
      value: '₴234,567',
      change: '+18% за місяць',
      icon: DollarSign,
      color: 'bg-yellow-100 text-yellow-600',
    },
  ];

  const recentUsers = [
    { id: 1, name: 'Олена Коваленко', email: 'olena@example.com', role: 'Студент', joined: '2024-01-15', status: 'active' },
    { id: 2, name: 'Андрій Мельник', email: 'andrii@example.com', role: 'Викладач', joined: '2024-01-14', status: 'active' },
    { id: 3, name: 'Марія Іванова', email: 'maria@example.com', role: 'Студент', joined: '2024-01-13', status: 'pending' },
    { id: 4, name: 'Дмитро Петренко', email: 'dmytro@example.com', role: 'Викладач', joined: '2024-01-12', status: 'active' },
  ];

  const recentBookings = [
    { id: 1, student: 'Олена Коваленко', tutor: 'Андрій Мельник', subject: 'Математика', date: '2024-01-20', time: '10:00', status: 'confirmed' },
    { id: 2, student: 'Марія Іванова', tutor: 'Олена Коваленко', subject: 'Англійська мова', date: '2024-01-20', time: '14:00', status: 'pending' },
    { id: 3, student: 'Дмитро Петренко', tutor: 'Ігор Шевченко', subject: 'Програмування', date: '2024-01-21', time: '16:00', status: 'confirmed' },
  ];

  const tabs = [
    { id: 'overview', label: 'Огляд', icon: BarChart3 },
    { id: 'users', label: 'Користувачі', icon: Users },
    { id: 'tutors', label: 'Репетитори', icon: BookOpen },
    { id: 'bookings', label: 'Бронювання', icon: Calendar },
    { id: 'settings', label: 'Налаштування', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-8 h-8 text-lime-600" />
            <h1 className="text-3xl font-bold text-gray-900">Панель адміністратора</h1>
          </div>
          <p className="text-gray-600">Керування платформою та моніторинг системи</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm mb-6 overflow-hidden">
          <div className="flex border-b border-gray-200">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'text-lime-600 border-b-2 border-lime-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>
                    <h3 className="text-gray-600 text-sm mb-1">{stat.title}</h3>
                    <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                    <p className="text-sm text-green-600">{stat.change}</p>
                  </div>
                );
              })}
            </div>

            {/* Recent Activity */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5 text-lime-600" />
                  Останні користувачі
                </h2>
                <div className="space-y-3">
                  {recentUsers.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{user.name}</p>
                        <p className="text-sm text-gray-600">{user.email}</p>
                      </div>
                      <div className="text-right">
                        <span className={`px-2 py-1 rounded text-xs ${
                          user.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {user.status === 'active' ? 'Активний' : 'Очікує'}
                        </span>
                        <p className="text-xs text-gray-500 mt-1">{user.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-lime-600" />
                  Останні бронювання
                </h2>
                <div className="space-y-3">
                  {recentBookings.map((booking) => (
                    <div key={booking.id} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium text-gray-900">{booking.student}</p>
                        <span className={`px-2 py-1 rounded text-xs ${
                          booking.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {booking.status === 'confirmed' ? 'Підтверджено' : 'Очікує'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{booking.tutor} • {booking.subject}</p>
                      <p className="text-xs text-gray-500">{booking.date} о {booking.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Керування користувачами</h2>
              <button className="flex items-center gap-2 bg-lime-600 text-white px-4 py-2 rounded-lg hover:bg-lime-700 transition-colors">
                <UserPlus className="w-4 h-4" />
                Додати користувача
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-gray-700 font-semibold">Ім'я</th>
                    <th className="text-left py-3 px-4 text-gray-700 font-semibold">Email</th>
                    <th className="text-left py-3 px-4 text-gray-700 font-semibold">Роль</th>
                    <th className="text-left py-3 px-4 text-gray-700 font-semibold">Статус</th>
                    <th className="text-left py-3 px-4 text-gray-700 font-semibold">Дії</th>
                  </tr>
                </thead>
                <tbody>
                  {recentUsers.map((user) => (
                    <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">{user.name}</td>
                      <td className="py-3 px-4 text-gray-600">{user.email}</td>
                      <td className="py-3 px-4">{user.role}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded text-xs ${
                          user.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {user.status === 'active' ? 'Активний' : 'Очікує'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button className="text-lime-600 hover:text-lime-700 text-sm">Редагувати</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tutors Tab */}
        {activeTab === 'tutors' && (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Керування репетиторами</h2>
              <button className="flex items-center gap-2 bg-lime-600 text-white px-4 py-2 rounded-lg hover:bg-lime-700 transition-colors">
                <UserPlus className="w-4 h-4" />
                Додати репетитора
              </button>
            </div>
            <div className="text-center py-12 text-gray-500">
              <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <p>Список репетиторів буде тут</p>
            </div>
          </div>
        )}

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Керування бронюваннями</h2>
              <div className="flex gap-2">
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  Експорт
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-gray-700 font-semibold">Студент</th>
                    <th className="text-left py-3 px-4 text-gray-700 font-semibold">Репетитор</th>
                    <th className="text-left py-3 px-4 text-gray-700 font-semibold">Предмет</th>
                    <th className="text-left py-3 px-4 text-gray-700 font-semibold">Дата</th>
                    <th className="text-left py-3 px-4 text-gray-700 font-semibold">Час</th>
                    <th className="text-left py-3 px-4 text-gray-700 font-semibold">Статус</th>
                    <th className="text-left py-3 px-4 text-gray-700 font-semibold">Дії</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map((booking) => (
                    <tr key={booking.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">{booking.student}</td>
                      <td className="py-3 px-4">{booking.tutor}</td>
                      <td className="py-3 px-4">{booking.subject}</td>
                      <td className="py-3 px-4">{booking.date}</td>
                      <td className="py-3 px-4">{booking.time}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded text-xs ${
                          booking.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {booking.status === 'confirmed' ? 'Підтверджено' : 'Очікує'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button className="text-lime-600 hover:text-lime-700 text-sm">Переглянути</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Налаштування системи</h2>
            <div className="space-y-6">
              <div className="p-4 border border-gray-200 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Загальні налаштування</h3>
                <p className="text-gray-600 text-sm mb-4">Керування основними параметрами платформи</p>
                <button className="px-4 py-2 bg-lime-600 text-white rounded-lg hover:bg-lime-700 transition-colors">
                  Редагувати
                </button>
              </div>
              <div className="p-4 border border-gray-200 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Безпека</h3>
                <p className="text-gray-600 text-sm mb-4">Налаштування безпеки та доступу</p>
                <button className="px-4 py-2 bg-lime-600 text-white rounded-lg hover:bg-lime-700 transition-colors">
                  Редагувати
                </button>
              </div>
              <div className="p-4 border border-gray-200 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Повідомлення</h3>
                <p className="text-gray-600 text-sm mb-4">Налаштування системи повідомлень</p>
                <button className="px-4 py-2 bg-lime-600 text-white rounded-lg hover:bg-lime-700 transition-colors">
                  Редагувати
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

