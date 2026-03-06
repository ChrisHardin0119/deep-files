'use client';

import { useState, useRef, useEffect } from 'react';

interface Props {
  onSubmit: (query: string) => void;
  isLoading: boolean;
}

export default function InvestigationInput({ onSubmit, isLoading }: Props) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;
    onSubmit(query.trim());
    setQuery('');
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className="text-xs text-gray-600 mb-2 tracking-widest">
        {'>'} SUBMIT SUBJECT FOR INVESTIGATION
      </div>
      <div className="relative rounded-lg overflow-hidden" style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(220, 38, 38, 0.2)',
        boxShadow: '0 0 30px rgba(220, 38, 38, 0.05)',
      }}>
        <div className="flex items-center">
          <span className="text-red-500 text-sm pl-4 font-bold">{'>'}</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value.slice(0, 200))}
            placeholder={isLoading ? 'ACCESSING CLASSIFIED FILES...' : 'Why do gas stations sell pizza now?'}
            disabled={isLoading}
            className="flex-1 bg-transparent text-gray-100 placeholder-gray-600 px-3 py-4 focus:outline-none text-sm font-mono"
          />
          <button
            type="submit"
            disabled={!query.trim() || isLoading}
            className="px-5 py-4 text-xs tracking-widest font-bold transition-all duration-200"
            style={{
              color: query.trim() && !isLoading ? '#dc2626' : '#374151',
              background: query.trim() && !isLoading ? 'rgba(220, 38, 38, 0.1)' : 'transparent',
              cursor: query.trim() && !isLoading ? 'pointer' : 'default',
            }}
          >
            {isLoading ? (
              <span className="loading-dots">
                <span>.</span><span>.</span><span>.</span>
              </span>
            ) : 'INVESTIGATE'}
          </button>
        </div>
      </div>
      <div className="flex justify-between items-center mt-2 px-1">
        <span className="text-xs text-gray-700 font-mono">
          {isLoading ? '⚠ DEEP FILES EXTRACTION IN PROGRESS — DO NOT CLOSE THIS WINDOW' : 'ALL QUERIES ARE LOGGED. THERE IS NO ANONYMITY.'}
        </span>
        <span className="text-xs text-gray-700">{query.length}/200</span>
      </div>
    </form>
  );
}
