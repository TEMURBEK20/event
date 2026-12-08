import React, { useState } from 'react';
import { X, Lock, CheckCircle2 } from 'lucide-react';
import {
  EventItem,
  formatUzbekDate,
  getRemainingSeats,
  isEventFull,
} from '../types/event';

interface RegisterModalProps {
  event: EventItem | null;
  onClose: () => void;
  onSubmitRegistration: (
    eventId: string,
    payload: { fullName: string; contact: string; note?: string }
  ) => { ok: boolean; error?: string; closedAfter?: boolean };
}

export const RegisterModal: React.FC<RegisterModalProps> = ({
  event,
  onClose,
  onSubmitRegistration,
}) => {
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [successInfo, setSuccessInfo] = useState<{
    attendeeName: string;
    closedAfter: boolean;
  } | null>(null);

  if (!event) return null;

  const full = isEventFull(event);
  const remaining = getRemainingSeats(event);

  const handleClose = () => {
    setFullName('');
    setContact('');
    setNote('');
    setError('');
    setSuccessInfo(null);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedName = fullName.trim();
    const trimmedContact = contact.trim();

    if (trimmedName.length < 2) {
      setError('Ism va familiyangizni to‘liq kiriting.');
      return;
    }
    if (trimmedContact.length < 5) {
      setError('Telefon raqam yoki email manzilini kiriting.');
      return;
    }

    const result = onSubmitRegistration(event.id, {
      fullName: trimmedName,
      contact: trimmedContact,
      note: note.trim() || undefined,
    });

    if (!result.ok) {
      setError(result.error ?? 'Ro‘yxatdan o‘tishda xatolik yuz berdi.');
      return;
    }

    setSuccessInfo({
      attendeeName: trimmedName,
      closedAfter: Boolean(result.closedAfter),
    });
    setFullName('');
    setContact('');
    setNote('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="register-modal-title"
    >
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <h2
            id="register-modal-title"
            className="font-display text-lg font-semibold text-slate-900"
          >
            Tadbirga ro‘yxatdan o‘tish
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Yopish"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          <div className="pb-4 mb-5 border-b border-slate-100">
            <h3 className="font-display text-base font-semibold text-slate-900">
              {event.title}
            </h3>
            <p className="mt-1 text-xs text-slate-500 font-mono tabular-nums">
              {formatUzbekDate(event.date)} · {event.time} ·{' '}
              <span className="font-sans text-slate-600">{event.location}</span>
            </p>
            <p className="mt-2 text-xs font-medium text-slate-700 tabular-nums">
              Bandlik: {event.attendees.length} / {event.capacity} o‘rin (
              {full ? 'Joy qolmadi' : `${remaining} ta joy qoldi`})
            </p>
          </div>

          {successInfo ? (
            <div className="space-y-4">
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-sm text-emerald-900 space-y-1.5">
                <div className="flex items-center gap-2 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Ro‘yxatdan o‘tish muvaffaqiyatli yakunlandi</span>
                </div>
                <p className="text-emerald-800">
                  {successInfo.attendeeName} ushbu tadbir ro‘yxatiga qo‘shildi.
                </p>
                {successInfo.closedAfter && (
                  <p className="pt-1 text-xs font-medium text-amber-800">
                    Oxirgi bo‘sh joy band qilindi — ushbu tadbir uchun ro‘yxatdan
                    o‘tish endi avtomatik yopildi.
                  </p>
                )}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-5 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
                >
                  Tayyor
                </button>
              </div>
            </div>
          ) : full ? (
            <div className="space-y-4">
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-sm text-red-800 flex items-start gap-2.5">
                <Lock className="w-4 h-4 mt-0.5 shrink-0 text-red-700" />
                <div>
                  <p className="font-semibold">Joylar to‘lgan</p>
                  <p className="mt-0.5">
                    Barcha {event.capacity} ta o‘rin band qilingani sababli
                    ro‘yxatdan o‘tish yopilgan.
                  </p>
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                >
                  Yopish
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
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
                  htmlFor="reg-fullname"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Ism va familiya <span className="text-red-600">*</span>
                </label>
                <input
                  id="reg-fullname"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Masalan: Javohir Rahimov"
                  maxLength={80}
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="reg-contact"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Telefon raqam yoki Email <span className="text-red-600">*</span>
                </label>
                <input
                  id="reg-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="+998 90 123 45 67 yoki email@mail.uz"
                  maxLength={80}
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="reg-note"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Izoh (ixtiyoriy)
                </label>
                <input
                  id="reg-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Soha yoki qisqa savol..."
                  maxLength={120}
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
                >
                  Tasdiqlash
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
