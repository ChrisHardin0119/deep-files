'use client';

import { useState, useEffect } from 'react';
import { Dossier } from '@/lib/types';
import InvestigationInput from '@/components/InvestigationInput';
import EvidenceCard from '@/components/EvidenceCard';
import ThreatMeter from '@/components/ThreatMeter';
import Timeline from '@/components/Timeline';
import RedactedText from '@/components/RedactedText';

const EXAMPLE_TOPICS = [
  'Why do all gas stations sell pizza now?',
  'Why do socks always disappear in the dryer?',
  'Why is the McDonald\'s ice cream machine always broken?',
  'Why do IKEA stores all have the same layout?',
  'Why do cats knock things off tables?',
  'Why do we never see baby pigeons?',
  'Why do all dentist offices play the same music?',
  'Why do elevators have a close-door button that doesn\'t work?',
];

export default function Home() {
  const [dossier, setDossier] = useState<Dossier | null>(null);
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showStamp, setShowStamp] = useState(false);
  const [revealedSections, setRevealedSections] = useState(0);
  const [randomTopic, setRandomTopic] = useState('');

  useEffect(() => {
    setRandomTopic(EXAMPLE_TOPICS[Math.floor(Math.random() * EXAMPLE_TOPICS.length)]);
  }, []);

  // Stagger section reveals
  useEffect(() => {
    if (!dossier) return;
    const total = dossier.sections.length + 3; // sections + timeline + sources + warning
    if (revealedSections >= total) return;

    const timer = setTimeout(() => {
      setRevealedSections(prev => prev + 1);
    }, 600);
    return () => clearTimeout(timer);
  }, [dossier, revealedSections]);

  // Show classified stamp after dossier loads
  useEffect(() => {
    if (dossier && !showStamp) {
      const timer = setTimeout(() => setShowStamp(true), 300);
      return () => clearTimeout(timer);
    }
  }, [dossier, showStamp]);

  const handleInvestigate = async (topic: string) => {
    setIsLoading(true);
    setError(null);
    setDossier(null);
    setShowStamp(false);
    setRevealedSections(0);
    setQuery(topic);

    try {
      const res = await fetch('/api/investigate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: topic }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Investigation failed');
      }

      const data = await res.json();
      setDossier(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ACCESS DENIED');
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewInvestigation = () => {
    setDossier(null);
    setQuery('');
    setShowStamp(false);
    setRevealedSections(0);
    setError(null);
    setRandomTopic(EXAMPLE_TOPICS[Math.floor(Math.random() * EXAMPLE_TOPICS.length)]);
  };

  return (
    <main className="min-h-screen relative">
      {/* Scanner line effect */}
      <div className="scanner-line" />

      {/* Header */}
      <header className="px-4 py-4 flex items-center justify-between" style={{
        borderBottom: '1px solid rgba(220, 38, 38, 0.15)',
        background: 'linear-gradient(180deg, rgba(220, 38, 38, 0.03) 0%, transparent 100%)',
      }}>
        <button onClick={handleNewInvestigation} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <span className="text-2xl">📁</span>
          <div>
            <h1 className="text-sm font-bold tracking-[0.3em] text-red-500 flicker">DEEP FILES</h1>
            <p className="text-xs text-gray-600 tracking-wider">UNAUTHORIZED ACCESS DETECTED</p>
          </div>
        </button>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-xs text-gray-600 font-mono">ACTIVE</span>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Welcome state */}
        {!dossier && !isLoading && (
          <div className="py-12">
            <div className="text-center mb-10">
              <div className="text-6xl mb-6">📁</div>
              <h2 className="text-lg font-bold tracking-[0.2em] text-gray-200 mb-2">
                DEEP FILES
              </h2>
              <p className="text-sm text-gray-500 max-w-sm mx-auto mb-1">
                Submit any mundane topic. We&apos;ll show you what they don&apos;t want you to know.
              </p>
              <p className="text-xs text-gray-700 font-mono">
                EST. 1947 — CLEARANCE: ULTRA
              </p>
            </div>

            {/* Example topics */}
            <div className="mb-8">
              <div className="text-xs text-gray-600 tracking-widest mb-3">
                ◆ SUGGESTED INVESTIGATIONS
              </div>
              <div className="flex flex-wrap gap-2">
                {EXAMPLE_TOPICS.slice(0, 4).map((topic) => (
                  <button
                    key={topic}
                    onClick={() => handleInvestigate(topic)}
                    className="text-xs px-3 py-2 rounded-md transition-all duration-200 text-left"
                    style={{
                      background: 'rgba(220, 38, 38, 0.05)',
                      border: '1px solid rgba(220, 38, 38, 0.15)',
                      color: '#9ca3af',
                    }}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Loading state */}
        {isLoading && (
          <div className="py-16 text-center">
            <div className="text-4xl mb-6 animate-pulse">🔍</div>
            <div className="text-sm text-red-500 tracking-widest font-bold mb-2">
              ACCESSING CLASSIFIED FILES
            </div>
            <p className="text-xs text-gray-600 mb-4">
              Investigation: &quot;{query}&quot;
            </p>
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-8 h-1 rounded-full"
                  style={{
                    backgroundColor: '#dc2626',
                    animation: `loadingDot 1.4s infinite`,
                    animationDelay: `${i * 0.15}s`,
                  }}
                />
              ))}
            </div>
            <div className="text-xs text-gray-700 font-mono space-y-1">
              <p className="flicker">{'>'} Bypassing security protocols...</p>
              <p style={{ animationDelay: '0.5s' }} className="flicker">{'>'} Decrypting archived documents...</p>
              <p style={{ animationDelay: '1s' }} className="flicker">{'>'} Cross-referencing shadow databases...</p>
            </div>
          </div>
        )}

        {/* Dossier display */}
        {dossier && (
          <div className="space-y-6">
            {/* Classification header */}
            <div className="relative p-6 rounded-lg" style={{
              background: 'rgba(220, 38, 38, 0.03)',
              border: '1px solid rgba(220, 38, 38, 0.15)',
            }}>
              {/* Classified stamp */}
              {showStamp && (
                <div className="absolute top-4 right-4 classified-stamp">
                  <div className="text-red-500 font-bold text-lg tracking-widest opacity-70"
                    style={{
                      border: '3px solid rgba(220, 38, 38, 0.5)',
                      padding: '4px 12px',
                      transform: 'rotate(-12deg)',
                    }}>
                    CLASSIFIED
                  </div>
                </div>
              )}

              <div className="text-xs text-red-500/60 tracking-widest mb-1 font-mono">
                {dossier.classification}
              </div>
              <div className="text-xs text-gray-600 font-mono mb-4">
                CASE: {dossier.caseNumber}
              </div>

              <h2 className="text-xl font-bold text-gray-100 tracking-wide mb-1 pr-24">
                {dossier.title}
              </h2>
              <p className="text-sm text-gray-500 italic mb-4">
                {dossier.subtitle}
              </p>

              <div className="text-xs text-gray-600 tracking-widest mb-2">EXECUTIVE SUMMARY</div>
              <p className="text-sm leading-relaxed text-gray-300">
                {dossier.executiveSummary}
              </p>
            </div>

            {/* Threat meter */}
            <div className="fade-in-up">
              <ThreatMeter level={dossier.threatLevel} />
            </div>

            {/* Query reminder */}
            <div className="flex items-center gap-2 px-3 py-2 rounded-md" style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.04)',
            }}>
              <span className="text-xs text-gray-600">SUBJECT:</span>
              <span className="text-xs text-gray-400 font-mono">&quot;{query}&quot;</span>
            </div>

            {/* Evidence sections */}
            <div className="space-y-4">
              <div className="text-xs text-red-500 tracking-widest font-bold">
                ◆ EVIDENCE FILES
              </div>
              {dossier.sections.map((section, i) => (
                i < revealedSections ? (
                  <EvidenceCard key={i} section={section} index={i} />
                ) : null
              ))}
            </div>

            {/* Timeline */}
            {revealedSections > dossier.sections.length && dossier.timeline && (
              <div className="fade-in-up pt-4">
                <Timeline events={dossier.timeline} />
              </div>
            )}

            {/* Sources */}
            {revealedSections > dossier.sections.length + 1 && dossier.sources && (
              <div className="fade-in-up p-4 rounded-lg" style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.04)',
              }}>
                <div className="text-xs text-gray-500 tracking-widest mb-3">◆ CITED SOURCES</div>
                <div className="space-y-2">
                  {dossier.sources.map((src, i) => (
                    <p key={i} className="text-xs text-gray-600 font-mono pl-3" style={{
                      borderLeft: '2px solid rgba(96, 165, 250, 0.2)',
                    }}>
                      [{i + 1}] {src}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {/* Final warning */}
            {revealedSections > dossier.sections.length + 2 && dossier.finalWarning && (
              <div className="fade-in-up p-5 rounded-lg text-center" style={{
                background: 'rgba(220, 38, 38, 0.05)',
                border: '1px solid rgba(220, 38, 38, 0.2)',
                boxShadow: '0 0 40px rgba(220, 38, 38, 0.05)',
              }}>
                <div className="text-xs text-red-500 tracking-[0.3em] font-bold mb-3">
                  ⚠ FINAL WARNING ⚠
                </div>
                <p className="text-sm text-gray-300 leading-relaxed italic">
                  {dossier.finalWarning}
                </p>
              </div>
            )}

            {/* Related investigations */}
            {revealedSections > dossier.sections.length + 2 && dossier.connections && (
              <div className="fade-in-up">
                <div className="text-xs text-gray-500 tracking-widest mb-3">◆ CONNECTED INVESTIGATIONS</div>
                <div className="space-y-2">
                  {dossier.connections.map((conn, i) => (
                    <button
                      key={i}
                      onClick={() => handleInvestigate(conn)}
                      className="w-full text-left text-xs px-4 py-3 rounded-md transition-all duration-200 flex items-center gap-2"
                      style={{
                        background: 'rgba(220, 38, 38, 0.03)',
                        border: '1px solid rgba(220, 38, 38, 0.1)',
                        color: '#9ca3af',
                      }}
                    >
                      <span className="text-red-500">→</span>
                      {conn}
                      <span className="ml-auto text-red-500/50 text-xs">INVESTIGATE</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* New investigation button */}
            {revealedSections > dossier.sections.length + 2 && (
              <div className="text-center pt-4 pb-8 fade-in-up">
                <button
                  onClick={handleNewInvestigation}
                  className="text-xs text-gray-500 hover:text-red-400 px-6 py-3 rounded-lg transition-all duration-200"
                  style={{
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  ← NEW INVESTIGATION
                </button>
              </div>
            )}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mb-4 p-4 rounded-lg text-center" style={{
            backgroundColor: 'rgba(220, 38, 38, 0.1)',
            border: '1px solid rgba(220, 38, 38, 0.2)',
          }}>
            <div className="text-xs text-red-500 tracking-widest font-bold mb-1">ACCESS DENIED</div>
            <p className="text-sm text-red-300">{error}</p>
            <button onClick={handleNewInvestigation} className="text-xs text-gray-500 mt-3 hover:text-red-400 transition-colors">
              Retry Investigation
            </button>
          </div>
        )}
      </div>

      {/* Input — always at bottom */}
      <div className="sticky bottom-0 px-4 pb-4 pt-2" style={{
        background: 'linear-gradient(to top, #0a0a0a 80%, transparent)',
      }}>
        <div className="max-w-2xl mx-auto">
          <InvestigationInput onSubmit={handleInvestigate} isLoading={isLoading} />
        </div>
      </div>
    </main>
  );
}
