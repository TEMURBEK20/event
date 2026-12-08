import React, { useEffect, useMemo, useState } from 'react';
import { Search, Plus, RotateCcw, ArrowRight } from 'lucide-react';
import {
  EventItem,
  FilterMode,
  isEventFull,
} from './types/event';
import { HERO_AUDITORIUM_IMAGE, INITIAL_EVENTS } from './data/initialEvents';
import { Header } from './components/Header';
import { EventCard } from './components/EventCard';
import { CreateEventModal } from './components/CreateEventModal';
import { RegisterModal } from './components/RegisterModal';
import { AttendeesModal } from './components/AttendeesModal';
import { AllAttendeesModal } from './components/AllAttendeesModal';

const STORAGE_KEY = 'tadbirlar_uz_events_v1';

function loadStoredEvents(): EventItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_EVENTS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return INITIAL_EVENTS;
  } catch {
    return INITIAL_EVENTS;
  }
}

export default function App() {
  const [events, setEvents] = useState<EventItem[]>(loadStoredEvents);
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isAllAttendeesOpen, setIsAllAttendeesOpen] = useState(false);
  const [registerEventId, setRegisterEventId] = useState<string | null>(null);
  const [attendeesEventId, setAttendeesEventId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<EventItem | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
    } catch {
      // Ignore storage quota errors
    }
  }, [events]);

  const stats = useMemo(() => {
    const totalEvents = events.length;
    const fullEvents = events.filter(isEventFull).length;
    const openEvents = totalEvents - fullEvents;
    const totalAttendees = events.reduce(
      (sum, evt) => sum + evt.attendees.length,
      0
    );
    return { totalEvents, openEvents, fullEvents, totalAttendees };
  }, [events]);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return events.filter((evt) => {
      const full = isEventFull(evt);
      if (filterMode === 'open' && full) return false;
      if (filterMode === 'full' && !full) return false;
      if (!q) return true;
      return (
        evt.title.toLowerCase().includes(q) ||
        evt.location.toLowerCase().includes(q) ||
        evt.description.toLowerCase().includes(q)
      );
    });
  }, [events, filterMode, searchQuery]);

  const activeRegisterEvent = useMemo(
    () => events.find((e) => e.id === registerEventId) ?? null,
    [events, registerEventId]
  );

  const activeAttendeesEvent = useMemo(
    () => events.find((e) => e.id === attendeesEventId) ?? null,
    [events, attendeesEventId]
  );

  const handleCreateEvent = (payload: {
    title: string;
    date: string;
    time: string;
    location: string;
    capacity: number;
    description: string;
  }) => {
    const newEvent: EventItem = {
      id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: payload.title,
      date: payload.date,
      time: payload.time,
      location: payload.location,
      capacity: payload.capacity,
      description: payload.description,
      attendees: [],
      createdAt: new Date().toISOString(),
    };

    setEvents((prev) => [newEvent, ...prev]);
  };

  const handleRegisterAttendee = (
    eventId: string,
    payload: { fullName: string; contact: string; note?: string }
  ): { ok: boolean; error?: string; closedAfter?: boolean } => {
    const target = events.find((e) => e.id === eventId);
    if (!target) {
      return { ok: false, error: 'Tadbir topilmadi.' };
    }

    if (target.attendees.length >= target.capacity) {
      return {
        ok: false,
        error: 'Joylar to‘lgan. Ro‘yxatdan o‘tish yopilgan.',
      };
    }

    const normalizedContact = payload.contact.trim().toLowerCase();
    const alreadyRegistered = target.attendees.some(
      (att) => att.contact.trim().toLowerCase() === normalizedContact
    );
    if (alreadyRegistered) {
      return {
        ok: false,
        error: 'Ushbu aloqa ma’lumoti bilan allaqachon ro‘yxatdan o‘tilgan.',
      };
    }

    const newAttendee = {
      id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      fullName: payload.fullName,
      contact: payload.contact,
      note: payload.note,
      registeredAt: new Date().toISOString(),
    };

    const closedAfter = target.attendees.length + 1 >= target.capacity;

    setEvents((prev) =>
      prev.map((evt) => {
        if (evt.id !== eventId) return evt;
        if (evt.attendees.length >= evt.capacity) return evt;
        return {
          ...evt,
          attendees: [...evt.attendees, newAttendee],
        };
      })
    );

    return { ok: true, closedAfter };
  };

  const handleRemoveAttendee = (eventId: string, attendeeId: string) => {
    setEvents((prev) =>
      prev.map((evt) => {
        if (evt.id !== eventId) return evt;
        return {
          ...evt,
          attendees: evt.attendees.filter((att) => att.id !== attendeeId),
        };
      })
    );
  };

  const handleConfirmDeleteEvent = () => {
    if (!deleteTarget) return;
    setEvents((prev) => prev.filter((evt) => evt.id !== deleteTarget.id));
    if (registerEventId === deleteTarget.id) setRegisterEventId(null);
    if (attendeesEventId === deleteTarget.id) setAttendeesEventId(null);
    setDeleteTarget(null);
  };

  const handleResetDemo = () => {
    setEvents(INITIAL_EVENTS);
    setFilterMode('all');
    setSearchQuery('');
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        onOpenCreate={() => setIsCreateOpen(true)}
        onOpenAllAttendees={() => setIsAllAttendeesOpen(true)}
      />

      <main className="flex-1">
        {/* Hero Split */}
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 lg:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight text-slate-900 leading-[1.1] [text-wrap:balance]">
                  Tadbirlar e’loni va tezkor ro‘yxatdan o‘tish
                </h1>
                <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-xl">
                  Tadbir nomi, sanasi, o‘tkazilish joyi va sig‘imini e’lon qiling.
                  Foydalanuvchilar bo‘sh o‘rinlarga ro‘yxatdan o‘tadi, barcha
                  joylar to‘lganda esa ro‘yxatga olish avtomatik ravishda yopiladi.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setIsCreateOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>Yangi tadbir e’lon qilish</span>
                  </button>

                  <a
                    href="#tadbirlar"
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors whitespace-nowrap"
                  >
                    <span>Tadbirlarni ko‘rish</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="aspect-[16/9] lg:aspect-auto lg:h-full min-h-[260px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                  <img
                    src={HERO_AUDITORIUM_IMAGE}
                    alt="Zamonaviy konferensiya zali"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full-Width 4-Column KPI Strip */}
        <section id="statistika" className="bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
              <div className="py-5 pr-4">
                <p className="text-xs font-medium text-slate-500">
                  Jami tadbirlar
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
                  {stats.totalEvents}
                </p>
              </div>
              <div className="py-5 pl-4 lg:px-6">
                <p className="text-xs font-medium text-slate-500">
                  Ochiq tadbirlar
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-emerald-700 tabular-nums">
                  {stats.openEvents}
                </p>
              </div>
              <div className="py-5 pr-4 lg:px-6">
                <p className="text-xs font-medium text-slate-500">
                  Joylar to‘lgan (yopilgan)
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-red-700 tabular-nums">
                  {stats.fullEvents}
                </p>
              </div>
              <div className="py-5 pl-4 lg:pl-6">
                <p className="text-xs font-medium text-slate-500">
                  Ro‘yxatdan o‘tganlar
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
                  {stats.totalAttendees}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Events Catalog & Controls */}
        <section id="tadbirlar" className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                E’lon qilingan tadbirlar
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                O‘zingizga mos tadbirni tanlab ro‘yxatdan o‘ting
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 sm:flex-initial sm:w-64">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Nomi yoki joyi bo‘yicha qidirish..."
                  className="w-full pl-9 pr-3 py-2 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-700"
                />
              </div>

              <div
                className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
                role="tablist"
                aria-label="Tadbir holati bo‘yicha saralash"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={filterMode === 'all'}
                  onClick={() => setFilterMode('all')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    filterMode === 'all'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Barchasi
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={filterMode === 'open'}
                  onClick={() => setFilterMode('open')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    filterMode === 'open'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Ochiq
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={filterMode === 'full'}
                  onClick={() => setFilterMode('full')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    filterMode === 'full'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Yopilgan
                </button>
              </div>
            </div>
          </div>

          {filteredEvents.length === 0 ? (
            <div className="mt-8 bg-white border border-slate-200 rounded-xl p-12 text-center">
              <p className="font-display text-lg font-semibold text-slate-900">
                Mos keladigan tadbirlar topilmadi
              </p>
              <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto">
                Qidiruv so‘zini yoki filtrni o‘zgartiring, yoxud yangi tadbir
                e’lon qiling.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                {(searchQuery || filterMode !== 'all') && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setFilterMode('all');
                    }}
                    className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                  >
                    Filtrni tozalash
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(true)}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
                >
                  Yangi tadbir qo‘shish
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((evt) => (
                <EventCard
                  key={evt.id}
                  event={evt}
                  onRegister={(item) => setRegisterEventId(item.id)}
                  onViewAttendees={(item) => setAttendeesEventId(item.id)}
                  onDelete={(item) => setDeleteTarget(item)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <span className="font-display font-semibold text-slate-800">
              Tadbirlar.uz
            </span>
            <span aria-hidden="true">·</span>
            <span>Tadbirlarni e’lon qilish va joylar sig‘imini boshqarish</span>
          </div>

          <button
            type="button"
            onClick={handleResetDemo}
            className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Boshlang‘ich tadbirlarni tiklash</span>
          </button>
        </div>
      </footer>

      {/* Modals */}
      <CreateEventModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreate={handleCreateEvent}
      />

      <RegisterModal
        event={activeRegisterEvent}
        onClose={() => setRegisterEventId(null)}
        onSubmitRegistration={handleRegisterAttendee}
      />

      <AttendeesModal
        event={activeAttendeesEvent}
        onClose={() => setAttendeesEventId(null)}
        onRemoveAttendee={handleRemoveAttendee}
        onSwitchToRegister={(evt) => {
          setAttendeesEventId(null);
          setRegisterEventId(evt.id);
        }}
      />

      <AllAttendeesModal
        isOpen={isAllAttendeesOpen}
        events={events}
        onClose={() => setIsAllAttendeesOpen(false)}
        onRemoveAttendee={handleRemoveAttendee}
      />

      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-event-title"
        >
          <div className="w-full max-w-sm bg-white border border-slate-200 rounded-xl shadow-lg p-6">
            <h2
              id="delete-event-title"
              className="font-display text-lg font-semibold text-slate-900"
            >
              Tadbirni o‘chirish
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              “{deleteTarget.title}” tadbiri va unga bog‘liq{' '}
              <span className="font-medium tabular-nums">
                {deleteTarget.attendees.length} ta
              </span>{' '}
              ro‘yxatdan o‘tish ma’lumoti o‘chiriladi.
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
              >
                Bekor qilish
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteEvent}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors cursor-pointer"
              >
                O‘chirish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
