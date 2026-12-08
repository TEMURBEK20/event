import React, { useMemo, useState } from 'react';
import { Search, X, UserMinus } from 'lucide-react';
import {
  EventItem,
  formatRegisteredTime,
  formatUzbekDate,
} from '../types/event';

interface AllAttendeesModalProps {
  isOpen: boolean;
  events: EventItem[];
  onClose: () => void;
  onRemoveAttendee: (eventId: string, attendeeId: string) => void;
}

export const AllAttendeesModal: React.FC<AllAttendeesModalProps> = ({
  isOpen,
  events,
  onClose,
  onRemoveAttendee,
}) => {
  const [query, setQuery] = useState('');

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = events.flatMap((evt) =>
      evt.attendees.map((att) => ({
        eventId: evt.id,
        eventTitle: evt.title,
        eventDate: evt.date,
        eventLocation: evt.location,
        attendee: att,
      }))
    );

    const sorted = list.sort((a, b) =>
      b.attendee.registeredAt.localeCompare(a.attendee.registeredAt)
    );

    if (!q) return sorted;
    return sorted.filter(
      (item) =>
        item.attendee.fullName.toLowerCase().includes(q) ||
        item.attendee.contact.toLowerCase().includes(q) ||
        item.eventTitle.toLowerCase().includes(q)
    );
  }, [events, query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="all-attendees-title"
    >
      <div className="w-full max-w-3xl bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden flex flex-col max-h-[85vh]">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2
              id="all-attendees-title"
              className="font-display text-lg font-semibold text-slate-900"
            >
              Barcha qatnashchilar
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              Jami {rows.length} ta ro‘yxatga olingan qatnashchi
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Yopish"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-3 border-b border-slate-200 bg-slate-50 shrink-0">
          <div className="relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ism, aloqa yoki tadbir nomi bo‘yicha qidirish..."
              className="w-full pl-9 pr-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-700"
            />
          </div>
        </div>

        <div className="overflow-y-auto flex-1">
          {rows.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-sm font-medium text-slate-700">
                Qatnashchilar topilmadi
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Qidiruv so‘zini o‘zgartiring yoki tadbirlarga yangi qatnashchi
                qo‘shing.
              </p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-medium text-slate-500 bg-slate-50/50">
                  <th className="py-2.5 px-6">Qatnashchi</th>
                  <th className="py-2.5 px-4">Tadbir</th>
                  <th className="py-2.5 px-4">Vaqt</th>
                  <th className="py-2.5 px-6 text-right">Amal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {rows.map(({ eventId, eventTitle, eventDate, attendee }) => (
                  <tr
                    key={`${eventId}-${attendee.id}`}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="py-3 px-6">
                      <p className="font-medium text-slate-900">
                        {attendee.fullName}
                      </p>
                      <p className="text-xs font-mono text-slate-500">
                        {attendee.contact}
                      </p>
                    </td>
                    <td className="py-3 px-4">
                      <p className="text-slate-800 font-medium">{eventTitle}</p>
                      <p className="text-xs text-slate-500 tabular-nums">
                        {formatUzbekDate(eventDate)}
                      </p>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-500 tabular-nums whitespace-nowrap">
                      {formatRegisteredTime(attendee.registeredAt)}
                    </td>
                    <td className="py-3 px-6 text-right">
                      <button
                        type="button"
                        onClick={() => onRemoveAttendee(eventId, attendee.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-600 hover:text-red-700 hover:bg-red-50 border border-slate-200 hover:border-red-200 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <UserMinus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Chiqarish</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
