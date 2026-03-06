'use client';

import { EvidenceSection } from '@/lib/types';
import RedactedText from './RedactedText';

const TYPE_CONFIG: Record<string, { icon: string; label: string; color: string; border: string }> = {
  testimony: { icon: '🗣️', label: 'EYEWITNESS TESTIMONY', color: '#a78bfa', border: 'rgba(167, 139, 250, 0.2)' },
  document: { icon: '📄', label: 'LEAKED DOCUMENT', color: '#60a5fa', border: 'rgba(96, 165, 250, 0.2)' },
  intercepted: { icon: '📡', label: 'INTERCEPTED COMMUNICATION', color: '#f472b6', border: 'rgba(244, 114, 182, 0.2)' },
  analysis: { icon: '🔬', label: 'DEEP ANALYSIS', color: '#fbbf24', border: 'rgba(251, 191, 36, 0.2)' },
  fieldreport: { icon: '🔍', label: 'FIELD REPORT', color: '#34d399', border: 'rgba(52, 211, 153, 0.2)' },
};

interface Props {
  section: EvidenceSection;
  index: number;
}

export default function EvidenceCard({ section, index }: Props) {
  const config = TYPE_CONFIG[section.type] || TYPE_CONFIG.document;

  return (
    <div
      className="fade-in-up paper-texture rounded-lg overflow-hidden"
      style={{
        animationDelay: `${index * 0.3}s`,
        animationFillMode: 'backwards',
        border: `1px solid ${config.border}`,
      }}
    >
      {/* Header bar */}
      <div className="flex items-center gap-2 px-4 py-2" style={{
        background: `linear-gradient(90deg, ${config.border}, transparent)`,
        borderBottom: `1px solid ${config.border}`,
      }}>
        <span className="text-sm">{config.icon}</span>
        <span className="text-xs tracking-widest font-bold" style={{ color: config.color }}>
          {config.label}
        </span>
        <span className="ml-auto text-xs text-gray-600">SEC-{(index + 1).toString().padStart(3, '0')}</span>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-sm font-bold text-gray-200 mb-3 tracking-wide">
          {section.title}
        </h3>
        <p className="text-sm leading-relaxed text-gray-400">
          <RedactedText text={section.content} redactedWords={section.redactedWords} />
        </p>
      </div>

      {/* Footer */}
      <div className="px-4 py-2 flex items-center gap-2" style={{
        borderTop: '1px solid rgba(255,255,255,0.04)',
        background: 'rgba(0,0,0,0.2)',
      }}>
        <span className="text-xs text-gray-600">CLEARANCE: LEVEL {Math.min(index + 3, 7)}</span>
        <span className="text-xs text-gray-700 ml-auto">VERIFIED: ██/██/████</span>
      </div>
    </div>
  );
}
