import React from 'react';
import { X, UserMinus, UserPlus, Lock } from 'lucide-react';
import {
  EventItem,
  formatRegisteredTime,
  formatUzbekDate,
  isEventFull,
} from '../types/event';

interface AttendeesModalProps {
  event: EventItem | null;
  onClose: () => void;
  onRemoveAttendee: (eventId: string, attendeeId: string) => void;
  onSwitchToRegister: (event: EventItem) => void;
}

export const AttendeesModal: React.FC<AttendeesModalProps> = ({
  event,
  onClose,
  onRemoveAttendee,
  onSwitchToRegister,
}) => {
  if (!event) return null;

  const full = isEventFull(event);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="attendees-modal-title"
    >
      <div className="w-full max-w-xl bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden flex flex-col max-h-[85vh]">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <h2
              id="attendees-modal-title"
              className="font-display text-lg font-semibold text-slate-900 truncate"
            >
              Qatnashchilar ro‘yxati
            </h2>
            <p className="text-xs text-slate-500 truncate mt-0.5">
              {event.title} · {formatUzbekDate(event.date)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            aria-label="Yopish"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-4 text-xs shrink-0">
          <span className="font-mono font-medium text-slate-700 tabular-nums">
            Ro‘yxatdan o‘tganlar: {event.attendees.length} / {event.capacity}
          </span>
          {full ? (
            <span className="inline-flex items-center gap-1.5 text-red-700 font-medium">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Joylar to‘lgan</span>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => onSwitchToRegister(event)}
              className="inline-flex items-center gap-1.5 text-blue-700 hover:text-blue-800 font-medium cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Yangi qatnashchi qo‘shish</span>
            </button>
          )}
        </div>

        <div className="overflow-y-auto flex-1 divide-y divide-slate-100">
          {event.attendees.length === 0 ? (
            <div className="p-10 text-center">
              <p className="text-sm font-medium text-slate-700">
                Hozircha hech kim ro‘yxatdan o‘tmagan
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Birinchi qatnashchini qo‘shish uchun ro‘yxatdan o‘tish tugmasini
                bosing.
              </p>
            </div>
          ) : (
            event.attendees.map((att, index) => (
              <div
                key={att.id}
                className="px-6 py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs text-slate-400 tabular-nums w-5">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p className="text-sm font-medium text-slate-900 truncate">
                      {att.fullName}
                    </p>
                  </div>
                  <div className="mt-0.5 pl-7.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                    <span className="font-mono">{att.contact}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {formatRegisteredTime(att.registeredAt)}
                    </span>
                    {att.note && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-slate-600">{att.note}</span>
                      </>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onRemoveAttendee(event.id, att.id)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-red-700 hover:bg-red-50 border border-slate-200 hover:border-red-200 rounded-md transition-colors shrink-0 cursor-pointer"
                  title="Ro‘yxatdan chiqarish (joyni bo‘shatish)"
                >
                  <UserMinus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Bekor qilish</span>
                </button>
              </div>
            ))
          )}
        </div>

        <div className="px-6 py-3.5 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-500 shrink-0">
          <span>
            Qatnashchi bekor qilinsa, bo‘shagan joy uchun ro‘yxatdan o‘tish qayta
            ochiladi.
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer shrink-0 ml-4"
          >
            Yopish
          </button>
        </div>
      </div>
    </div>
  );
};
