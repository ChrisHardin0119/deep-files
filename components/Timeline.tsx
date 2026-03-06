'use client';

import { TimelineEvent } from '@/lib/types';

interface Props {
  events: TimelineEvent[];
}

export default function Timeline({ events }: Props) {
  return (
    <div className="relative">
      <h3 className="text-xs tracking-widest text-red-500 font-bold mb-4">
        ◆ OPERATIONAL TIMELINE
      </h3>
      <div className="red-string ml-3 pl-6 space-y-4">
        {events.map((evt, i) => (
          <div
            key={i}
            className="relative fade-in-up"
            style={{ animationDelay: `${i * 0.2}s`, animationFillMode: 'backwards' }}
          >
            {/* Red dot on the line */}
            <div className="absolute -left-[29px] top-1 w-2.5 h-2.5 rounded-full"
              style={{
                backgroundColor: evt.classified ? '#dc2626' : '#374151',
                boxShadow: evt.classified ? '0 0 8px rgba(220, 38, 38, 0.5)' : 'none',
              }}
            />

            <div className="flex items-start gap-3">
              <span className="text-xs font-mono shrink-0" style={{
                color: evt.classified ? '#dc2626' : '#6b7280',
              }}>
                {evt.date}
              </span>
              <p className="text-sm text-gray-400">
                {evt.classified && <span className="text-red-500 text-xs mr-1">[CLASSIFIED]</span>}
                {evt.event}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
