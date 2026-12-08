import React, { useState } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { formatUzbekDate } from '../types/event';

interface EventImageProps {
  src?: string;
  alt: string;
  title: string;
  date: string;
  location: string;
  className?: string;
}

export const EventImage: React.FC<EventImageProps> = ({
  src,
  alt,
  title,
  date,
  location,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (src && !hasError) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`w-full h-full bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50/60 flex flex-col justify-between p-5 border-b border-slate-200/70 ${className}`}
      aria-label={alt}
    >
      <div className="flex items-center justify-between text-xs text-slate-500 font-mono tabular-nums">
        <span className="inline-flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
          {formatUzbekDate(date)}
        </span>
      </div>
      <div>
        <p className="font-display text-base font-semibold text-slate-800 line-clamp-2 leading-snug">
          {title}
        </p>
        <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-500 truncate max-w-full">
          <MapPin className="w-3.5 h-3.5 shrink-0 text-slate-400" aria-hidden="true" />
          <span className="truncate">{location}</span>
        </p>
      </div>
    </div>
  );
};
