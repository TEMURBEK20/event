import React, { useState } from 'react';
import { X } from 'lucide-react';

interface CreateEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (payload: {
    title: string;
    date: string;
    time: string;
    location: string;
    capacity: number;
    description: string;
  }) => void;
}

export const CreateEventModal: React.FC<CreateEventModalProps> = ({
  isOpen,
  onClose,
  onCreate,
}) => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('2026-12-29');
  const [time, setTime] = useState('14:00');
  const [location, setLocation] = useState('');
  const [capacity, setCapacity] = useState('20');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedLocation = location.trim();
    const parsedCapacity = Number(capacity);

    if (!trimmedTitle) {
      setError('Tadbir nomini kiriting.');
      return;
    }
    if (!date) {
      setError('Tadbir sanasini tanlang.');
      return;
    }
    if (!time) {
      setError('Tadbir vaqtini kiriting.');
      return;
    }
    if (!trimmedLocation) {
      setError('Tadbir o‘tkaziladigan joyni kiriting.');
      return;
    }
    if (!Number.isInteger(parsedCapacity) || parsedCapacity < 1 || parsedCapacity > 5000) {
      setError('Sig‘im 1 dan 5000 gacha bo‘lgan butun son bo‘lishi kerak.');
      return;
    }

    onCreate({
      title: trimmedTitle,
      date,
      time,
      location: trimmedLocation,
      capacity: parsedCapacity,
      description: description.trim(),
    });

    setTitle('');
    setLocation('');
    setCapacity('20');
    setDescription('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-event-title"
    >
      <div className="w-full max-w-lg bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <h2
            id="create-event-title"
            className="font-display text-lg font-semibold text-slate-900"
          >
            Yangi tadbir e’lon qilish
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Yopish"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div
              role="alert"
              className="p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg"
            >
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="event-title"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Tadbir nomi <span className="text-red-600">*</span>
            </label>
            <input
              id="event-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Masalan: Toshkent Frontend Konferensiyasi"
              maxLength={120}
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="event-date"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Sanasi <span className="text-red-600">*</span>
              </label>
              <input
                id="event-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg font-mono focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                required
              />
            </div>

            <div>
              <label
                htmlFor="event-time"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Vaqti <span className="text-red-600">*</span>
              </label>
              <input
                id="event-time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg font-mono focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label
                htmlFor="event-location"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Joyi (Manzil) <span className="text-red-600">*</span>
              </label>
              <input
                id="event-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="IT Park, Toshkent"
                maxLength={120}
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                required
              />
            </div>

            <div>
              <label
                htmlFor="event-capacity"
                className="block text-sm font-medium text-slate-700 mb-1.5"
              >
                Sig‘imi (o‘rin) <span className="text-red-600">*</span>
              </label>
              <input
                id="event-capacity"
                type="number"
                min={1}
                max={5000}
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg font-mono tabular-nums focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                required
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="event-description"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Qisqacha ma’lumot (ixtiyoriy)
            </label>
            <textarea
              id="event-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tadbir mavzusi, spikerlar yoki qatnashchilar uchun muhim eslatma..."
              maxLength={320}
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15 resize-none"
            />
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Bekor qilish
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              E’lon qilish
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
