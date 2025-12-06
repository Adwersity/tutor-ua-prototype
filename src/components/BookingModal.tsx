import { useState, useEffect } from 'react';
import { X, Calendar, Clock, CreditCard } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  tutor?: any;
  onClose: () => void;
}

export function BookingModal({ isOpen, tutor, onClose }: BookingModalProps) {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [duration, setDuration] = useState('60');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !tutor) return null;

  const availableTimes = [
    '09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'
  ];

  const handleBooking = () => {
    if (!selectedDate || !selectedTime) {
      alert('Будь ласка, оберіть дату та час уроку');
      return;
    }
    alert(`Урок успішно заброньовано!\n\nВикладач: ${tutor.name}\nПредмет: ${tutor.subject}\nДата: ${selectedDate}\nЧас: ${selectedTime}\nТривалість: ${duration} хв\nВартість: ${tutor.price} ₴`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="bg-gradient-to-r from-lime-500 to-green-600 p-8 text-white">
          <h2 className="mb-2">Бронювання уроку</h2>
          <p className="text-lime-50">
            {tutor.name} • {tutor.subject}
          </p>
        </div>

        <div className="p-8 space-y-6">
          {/* Date Selection */}
          <div>
            <label className="flex items-center gap-2 text-gray-900 mb-3">
              <Calendar className="w-5 h-5 text-lime-600" />
              Оберіть дату
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500"
            />
          </div>

          {/* Time Selection */}
          <div>
            <label className="flex items-center gap-2 text-gray-900 mb-3">
              <Clock className="w-5 h-5 text-lime-600" />
              Оберіть час
            </label>
            <div className="grid grid-cols-5 gap-2">
              {availableTimes.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`py-2 px-3 rounded-lg border transition-all ${
                    selectedTime === time
                      ? 'bg-lime-600 text-white border-lime-600'
                      : 'border-gray-300 text-gray-700 hover:border-lime-500'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          {/* Duration */}
          <div>
            <label className="block text-gray-900 mb-3">
              Тривалість уроку
            </label>
            <div className="flex gap-3">
              {['30', '60', '90'].map((mins) => (
                <button
                  key={mins}
                  onClick={() => setDuration(mins)}
                  className={`flex-1 py-3 rounded-lg border transition-all ${
                    duration === mins
                      ? 'bg-lime-600 text-white border-lime-600'
                      : 'border-gray-300 text-gray-700 hover:border-lime-500'
                  }`}
                >
                  {mins} хв
                </button>
              ))}
            </div>
          </div>

          {/* Price Summary */}
          <div className="bg-lime-50 p-6 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">Вартість уроку</span>
              <span className="text-gray-900">{tutor.price} ₴</span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">Комісія платформи</span>
              <span className="text-gray-900">0 ₴</span>
            </div>
            <div className="border-t border-lime-200 my-3" />
            <div className="flex items-center justify-between">
              <span className="text-gray-900">Загалом</span>
              <span className="text-lime-700">{tutor.price} ₴</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Скасувати
            </button>
            <button
              onClick={handleBooking}
              className="flex-1 px-6 py-3 bg-lime-600 text-white rounded-lg hover:bg-lime-700 transition-colors flex items-center justify-center gap-2"
            >
              <CreditCard className="w-5 h-5" />
              Підтвердити бронювання
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
