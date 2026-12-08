import React from 'react';
import {
  CheckCircle2,
  Lock,
  AlertCircle,
  Users,
  Trash2,
} from 'lucide-react';
import {
  EventItem,
  formatUzbekDate,
  getRemainingSeats,
  isEventFull,
} from '../types/event';
import { EventImage } from './EventImage';

interface EventCardProps {
  event: EventItem;
  onRegister: (event: EventItem) => void;
  onViewAttendees: (event: EventItem) => void;
  onDelete: (event: EventItem) => void;
}

export const EventCard: React.FC<EventCardProps> = ({
  event,
  onRegister,
  onViewAttendees,
  onDelete,
}) => {
  const registeredCount = event.attendees.length;
  const remaining = getRemainingSeats(event);
  const full = isEventFull(event);
  const ratio = Math.min(100, Math.round((registeredCount / event.capacity) * 100));
  const nearlyFull = !full && (remaining <= 2 || ratio >= 80);

  return (
    <article className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-slate-300">
      <div>
        <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
          <EventImage
            src={event.imageUrl}
            alt={`${event.title} — ${event.location}`}
            title={event.title}
            date={event.date}
            location={event.location}
          />
        </div>

        <div className="p-6">
          <h3 className="font-display text-xl font-semibold text-slate-900 leading-snug">
            {event.title}
          </h3>

          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 font-mono tabular-nums">
            <span>{formatUzbekDate(event.date)}</span>
            <span aria-hidden="true">·</span>
            <span>{event.time}</span>
            <span aria-hidden="true">·</span>
            <span className="font-sans text-slate-600">{event.location}</span>
          </div>

          {event.description && (
            <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-2">
              {event.description}
            </p>
          )}

          <div className="mt-5 pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-slate-500">Sig‘im va bandlik</span>
              <span className="font-mono font-medium text-slate-900 tabular-nums">
                {registeredCount} / {event.capacity} o‘rin
              </span>
            </div>

            <div
              className="w-full h-2 bg-slate-100 rounded-sm overflow-hidden"
              role="progressbar"
              aria-valuenow={registeredCount}
              aria-valuemin={0}
              aria-valuemax={event.capacity}
              aria-label={`${event.title} bandlik darajasi`}
            >
              <div
                className={`h-full transition-all duration-200 ${
                  full
                    ? 'bg-red-600'
                    : nearlyFull
                      ? 'bg-amber-600'
                      : 'bg-blue-700'
                }`}
                style={{ width: `${ratio}%` }}
              />
            </div>

            <div className="mt-3 flex items-center gap-2 text-xs font-medium">
              {full ? (
                <span className="inline-flex items-center gap-1.5 text-red-700">
                  <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Joylar to‘lgan · Ro‘yxatdan o‘tish yopilgan</span>
                </span>
              ) : nearlyFull ? (
                <span className="inline-flex items-center gap-1.5 text-amber-700">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">
                    Ochiq · Atigi {remaining} ta joy qoldi
                  </span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">
                    Ochiq · {remaining} ta joy bo‘sh
                  </span>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onRegister(event)}
          disabled={full}
          className={`flex-1 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
            full
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
              : 'bg-blue-700 text-white hover:bg-blue-800 cursor-pointer'
          }`}
        >
          {full ? 'Ro‘yxatdan o‘tish yopilgan' : 'Ro‘yxatdan o‘tish'}
        </button>

        <button
          type="button"
          onClick={() => onViewAttendees(event)}
          className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
          title="Qatnashchilar ro‘yxatini ko‘rish"
        >
          <Users className="w-4 h-4 text-slate-500" aria-hidden="true" />
          <span>{registeredCount}</span>
        </button>

        <button
          type="button"
          onClick={() => onDelete(event)}
          className="p-2.5 text-slate-400 hover:text-red-700 hover:bg-red-50 border border-transparent hover:border-red-200 rounded-lg transition-colors shrink-0 cursor-pointer"
          aria-label={`${event.title} tadbirini o‘chirish`}
          title="Tadbirni o‘chirish"
        >
          <Trash2 className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
};
