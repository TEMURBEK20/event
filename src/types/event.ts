export interface Attendee {
  id: string;
  fullName: string;
  contact: string;
  note?: string;
  registeredAt: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  location: string;
  capacity: number;
  description: string;
  imageUrl?: string;
  attendees: Attendee[];
  createdAt: string;
}

export type FilterMode = 'all' | 'open' | 'full';

export function getRemainingSeats(event: EventItem): number {
  return Math.max(0, event.capacity - event.attendees.length);
}

export function isEventFull(event: EventItem): boolean {
  return event.attendees.length >= event.capacity;
}

const UZBEK_MONTHS = [
  'yanvar',
  'fevral',
  'mart',
  'aprel',
  'may',
  'iyun',
  'iyul',
  'avgust',
  'sentabr',
  'oktabr',
  'noyabr',
  'dekabr',
];

export function formatUzbekDate(dateStr: string): string {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return dateStr;
  }
  const [year, month, day] = parts;
  const monthName = UZBEK_MONTHS[month - 1] ?? '';
  return `${day}-${monthName} ${year}`;
}

export function formatRegisteredTime(iso: string): string {
  try {
    const date = new Date(iso);
    const day = date.getDate();
    const monthName = UZBEK_MONTHS[date.getMonth()] ?? '';
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${day}-${monthName}, ${hours}:${minutes}`;
  } catch {
    return iso;
  }
}
