import { useState } from 'react';
import { Calendar, Clock, Plus, Edit, Trash2, Check, X, Users, Download, Filter, Grid, List, Mail, Phone } from 'lucide-react';

interface TimeSlot {
  id: string;
  day: string;
  time: string;
  student?: string;
  subject?: string;
  status: 'available' | 'booked' | 'completed';
  duration?: number;
  studentEmail?: string;
  studentPhone?: string;
}

export function TeacherSchedule() {
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [filterStatus, setFilterStatus] = useState<'all' | 'available' | 'booked' | 'completed'>('all');
  const [editingSlot, setEditingSlot] = useState<string | null>(null);
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([
    { id: '1', day: 'Понеділок', time: '09:00', status: 'available', duration: 60 },
    { id: '2', day: 'Понеділок', time: '10:00', student: 'Олена Коваленко', subject: 'Англійська мова', status: 'booked', duration: 60, studentEmail: 'olena@example.com', studentPhone: '+380501234567' },
    { id: '3', day: 'Понеділок', time: '11:00', status: 'available', duration: 60 },
    { id: '4', day: 'Вівторок', time: '14:00', student: 'Андрій Мельник', subject: 'Математика', status: 'booked', duration: 90, studentEmail: 'andrii@example.com', studentPhone: '+380501234568' },
    { id: '5', day: 'Вівторок', time: '15:00', status: 'available', duration: 60 },
    { id: '6', day: 'Середа', time: '16:00', student: 'Марія Іванова', subject: 'Українська мова', status: 'booked', duration: 60, studentEmail: 'maria@example.com', studentPhone: '+380501234569' },
    { id: '7', day: 'Четвер', time: '10:00', status: 'available', duration: 60 },
    { id: '8', day: 'П\'ятниця', time: '17:00', student: 'Дмитро Петренко', subject: 'Фізика', status: 'booked', duration: 90, studentEmail: 'dmytro@example.com', studentPhone: '+380501234570' },
  ]);
  const [isAddingSlot, setIsAddingSlot] = useState(false);
  const [isBulkAdding, setIsBulkAdding] = useState(false);
  const [newSlot, setNewSlot] = useState({ day: '', time: '', duration: 60 });
  const [bulkSlots, setBulkSlots] = useState({ days: [] as string[], startTime: '', endTime: '', duration: 60 });

  const daysOfWeek = ['Понеділок', 'Вівторок', 'Середа', 'Четвер', 'П\'ятниця', 'Субота', 'Неділя'];
  const timeOptions = Array.from({ length: 12 }, (_, i) => {
    const hour = 9 + i;
    return `${hour.toString().padStart(2, '0')}:00`;
  });

  const handleAddSlot = () => {
    if (newSlot.day && newSlot.time) {
      const slot: TimeSlot = {
        id: Date.now().toString(),
        day: newSlot.day,
        time: newSlot.time,
        status: 'available',
        duration: newSlot.duration || 60,
      };
      setTimeSlots([...timeSlots, slot]);
      setNewSlot({ day: '', time: '', duration: 60 });
      setIsAddingSlot(false);
    }
  };

  const handleBulkAddSlots = () => {
    if (bulkSlots.days.length > 0 && bulkSlots.startTime && bulkSlots.endTime) {
      const startHour = parseInt(bulkSlots.startTime.split(':')[0]);
      const endHour = parseInt(bulkSlots.endTime.split(':')[0]);
      const newSlots: TimeSlot[] = [];

      bulkSlots.days.forEach(day => {
        for (let hour = startHour; hour <= endHour; hour++) {
          const time = `${hour.toString().padStart(2, '0')}:00`;
          // Перевіряємо, чи слот вже існує
          const exists = timeSlots.some(slot => slot.day === day && slot.time === time);
          if (!exists) {
            newSlots.push({
              id: `${Date.now()}-${day}-${time}`,
              day,
              time,
              status: 'available',
              duration: bulkSlots.duration || 60,
            });
          }
        }
      });

      setTimeSlots([...timeSlots, ...newSlots]);
      setBulkSlots({ days: [], startTime: '', endTime: '', duration: 60 });
      setIsBulkAdding(false);
    }
  };

  const handleEditSlot = (id: string) => {
    setEditingSlot(id);
  };

  const handleSaveEdit = (id: string, updates: Partial<TimeSlot>) => {
    setTimeSlots(timeSlots.map(slot => 
      slot.id === id ? { ...slot, ...updates } : slot
    ));
    setEditingSlot(null);
  };

  const handleDeleteSlot = (id: string) => {
    setTimeSlots(timeSlots.filter(slot => slot.id !== id));
  };

  const handleToggleStatus = (id: string) => {
    setTimeSlots(timeSlots.map(slot => {
      if (slot.id === id) {
        if (slot.status === 'booked') {
          return { ...slot, status: 'completed' };
        } else if (slot.status === 'completed') {
          return { ...slot, status: 'booked' };
        } else {
          return { ...slot, status: 'available' };
        }
      }
      return slot;
    }));
  };

  const handleExportSchedule = () => {
    const csv = [
      ['День', 'Час', 'Статус', 'Студент', 'Предмет', 'Тривалість (хв)'].join(','),
      ...timeSlots.map(slot => [
        slot.day,
        slot.time,
        getStatusText(slot.status),
        slot.student || '',
        slot.subject || '',
        slot.duration || 60,
      ].join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `розклад_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'booked':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'completed':
        return 'bg-gray-100 text-gray-800 border-gray-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'available':
        return 'Вільний';
      case 'booked':
        return 'Заброньовано';
      case 'completed':
        return 'Завершено';
      default:
        return status;
    }
  };

  const filteredSlots = filterStatus === 'all' 
    ? timeSlots 
    : timeSlots.filter(slot => slot.status === filterStatus);

  const groupedSlots = daysOfWeek.map(day => ({
    day,
    slots: filteredSlots.filter(slot => slot.day === day).sort((a, b) => a.time.localeCompare(b.time)),
  }));

  const toggleBulkDay = (day: string) => {
    setBulkSlots(prev => ({
      ...prev,
      days: prev.days.includes(day)
        ? prev.days.filter(d => d !== day)
        : [...prev.days, day]
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Управління розкладом викладача</h1>
              <p className="text-gray-600">Керуйте своїм розкладом та доступністю для учнів</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleExportSchedule}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Download className="w-4 h-4" />
                Експорт
              </button>
              <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-4 py-2 ${viewMode === 'list' ? 'bg-lime-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('calendar')}
                  className={`px-4 py-2 ${viewMode === 'calendar' ? 'bg-lime-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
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
              <option value="available">Вільні</option>
              <option value="booked">Заброньовані</option>
              <option value="completed">Завершені</option>
            </select>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Вільні слоти</p>
                <p className="text-2xl font-bold text-green-600">
                  {timeSlots.filter(s => s.status === 'available').length}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Заброньовано</p>
                <p className="text-2xl font-bold text-blue-600">
                  {timeSlots.filter(s => s.status === 'booked').length}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Завершено</p>
                <p className="text-2xl font-bold text-gray-600">
                  {timeSlots.filter(s => s.status === 'completed').length}
                </p>
              </div>
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <Check className="w-6 h-6 text-gray-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Add New Slot */}
        <div className="bg-white rounded-xl p-6 shadow-sm mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Додати слоти</h2>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setIsBulkAdding(!isBulkAdding);
                  setIsAddingSlot(false);
                }}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Масове додавання
              </button>
              <button
                onClick={() => {
                  setIsAddingSlot(!isAddingSlot);
                  setIsBulkAdding(false);
                }}
                className="flex items-center gap-2 bg-lime-600 text-white px-4 py-2 rounded-lg hover:bg-lime-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                {isAddingSlot ? 'Скасувати' : 'Додати один слот'}
              </button>
            </div>
          </div>

          {isAddingSlot && (
            <div className="flex gap-4 items-end">
              <div className="flex-1">
                <label className="block text-gray-700 mb-2">День тижня</label>
                <select
                  value={newSlot.day}
                  onChange={(e) => setNewSlot({ ...newSlot, day: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
                >
                  <option value="">Оберіть день</option>
                  {daysOfWeek.map(day => (
                    <option key={day} value={day}>{day}</option>
                  ))}
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-gray-700 mb-2">Час</label>
                <select
                  value={newSlot.time}
                  onChange={(e) => setNewSlot({ ...newSlot, time: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
                >
                  <option value="">Оберіть час</option>
                  {timeOptions.map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
              <div className="w-32">
                <label className="block text-gray-700 mb-2">Тривалість (хв)</label>
                <select
                  value={newSlot.duration}
                  onChange={(e) => setNewSlot({ ...newSlot, duration: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
                >
                  <option value="30">30 хв</option>
                  <option value="60">60 хв</option>
                  <option value="90">90 хв</option>
                  <option value="120">120 хв</option>
                </select>
              </div>
              <button
                onClick={handleAddSlot}
                className="px-6 py-2 bg-lime-600 text-white rounded-lg hover:bg-lime-700 transition-colors"
              >
                Додати
              </button>
            </div>
          )}

          {isBulkAdding && (
            <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
              <div>
                <label className="block text-gray-700 mb-2">Оберіть дні тижня</label>
                <div className="flex flex-wrap gap-2">
                  {daysOfWeek.map(day => (
                    <button
                      key={day}
                      onClick={() => toggleBulkDay(day)}
                      className={`px-4 py-2 rounded-lg border transition-colors ${
                        bulkSlots.days.includes(day)
                          ? 'bg-lime-600 text-white border-lime-600'
                          : 'bg-white text-gray-700 border-gray-300 hover:border-lime-500'
                      }`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Час початку</label>
                  <select
                    value={bulkSlots.startTime}
                    onChange={(e) => setBulkSlots({ ...bulkSlots, startTime: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
                  >
                    <option value="">Оберіть час</option>
                    {timeOptions.map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Час закінчення</label>
                  <select
                    value={bulkSlots.endTime}
                    onChange={(e) => setBulkSlots({ ...bulkSlots, endTime: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
                  >
                    <option value="">Оберіть час</option>
                    {timeOptions.map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Тривалість (хв)</label>
                  <select
                    value={bulkSlots.duration}
                    onChange={(e) => setBulkSlots({ ...bulkSlots, duration: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
                  >
                    <option value="30">30 хв</option>
                    <option value="60">60 хв</option>
                    <option value="90">90 хв</option>
                    <option value="120">120 хв</option>
                  </select>
                </div>
              </div>
              <button
                onClick={handleBulkAddSlots}
                className="w-full px-6 py-2 bg-lime-600 text-white rounded-lg hover:bg-lime-700 transition-colors"
              >
                Додати всі слоти
              </button>
            </div>
          )}
        </div>

        {/* Schedule */}
        <div className="space-y-6">
          {groupedSlots.map(({ day, slots }) => (
            slots.length > 0 && (
              <div key={day} className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-lime-600" />
                  {day}
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {slots.map((slot) => (
                    <div
                      key={slot.id}
                      className={`border-2 rounded-lg p-4 ${getStatusColor(slot.status)}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span className="font-semibold">{slot.time}</span>
                        </div>
                        <span className="text-xs px-2 py-1 rounded-full bg-white/50">
                          {getStatusText(slot.status)}
                        </span>
                      </div>
                      
                      {slot.student && (
                        <div className="mt-2 pt-2 border-t border-current/20">
                          <p className="text-sm font-medium">{slot.student}</p>
                          <p className="text-xs opacity-80 mb-2">{slot.subject}</p>
                          {slot.duration && (
                            <p className="text-xs opacity-70 mb-2">Тривалість: {slot.duration} хв</p>
                          )}
                          <div className="flex flex-col gap-1 mt-2">
                            {slot.studentEmail && (
                              <a href={`mailto:${slot.studentEmail}`} className="text-xs opacity-80 hover:opacity-100 flex items-center gap-1">
                                <Mail className="w-3 h-3" />
                                {slot.studentEmail}
                              </a>
                            )}
                            {slot.studentPhone && (
                              <a href={`tel:${slot.studentPhone}`} className="text-xs opacity-80 hover:opacity-100 flex items-center gap-1">
                                <Phone className="w-3 h-3" />
                                {slot.studentPhone}
                              </a>
                            )}
                          </div>
                        </div>
                      )}
                      {!slot.student && slot.duration && (
                        <div className="mt-2 pt-2 border-t border-current/20">
                          <p className="text-xs opacity-70">Тривалість: {slot.duration} хв</p>
                        </div>
                      )}

                      <div className="flex gap-2 mt-3">
                        {slot.status === 'booked' && (
                          <button
                            onClick={() => handleToggleStatus(slot.id)}
                            className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 bg-white/50 rounded text-xs hover:bg-white/70 transition-colors"
                          >
                            <Check className="w-3 h-3" />
                            Завершити
                          </button>
                        )}
                        {slot.status === 'completed' && (
                          <button
                            onClick={() => handleToggleStatus(slot.id)}
                            className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 bg-white/50 rounded text-xs hover:bg-white/70 transition-colors"
                          >
                            <X className="w-3 h-3" />
                            Повернути
                          </button>
                        )}
                        {slot.status === 'available' && (
                          <button
                            onClick={() => handleEditSlot(slot.id)}
                            className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 bg-white/50 rounded text-xs hover:bg-white/70 transition-colors"
                          >
                            <Edit className="w-3 h-3" />
                            Редагувати
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteSlot(slot.id)}
                          className="px-3 py-1.5 bg-red-100 text-red-700 rounded text-xs hover:bg-red-200 transition-colors"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                      {editingSlot === slot.id && (
                        <div className="mt-3 pt-3 border-t border-current/20 space-y-2">
                          <div>
                            <label className="block text-xs mb-1">Тривалість (хв)</label>
                            <select
                              value={slot.duration || 60}
                              onChange={(e) => handleSaveEdit(slot.id, { duration: parseInt(e.target.value) })}
                              className="w-full px-2 py-1 text-xs border border-current/30 rounded bg-white/50"
                            >
                              <option value="30">30 хв</option>
                              <option value="60">60 хв</option>
                              <option value="90">90 хв</option>
                              <option value="120">120 хв</option>
                            </select>
                          </div>
                          <button
                            onClick={() => setEditingSlot(null)}
                            className="w-full px-2 py-1 text-xs bg-white/50 rounded hover:bg-white/70"
                          >
                            Зберегти
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )
          ))}
        </div>
      </div>
    </div>
  );
}

