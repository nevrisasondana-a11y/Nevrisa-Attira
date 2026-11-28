import React from 'react';
import { Search } from 'lucide-react';
import { PageId } from '../types/analytics';
import { StreamlineLogoMark, UserProfileAvatar } from './Avatars';

interface TopNavProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenQuickInput: () => void;
  isMonitoringRunning: boolean;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'analitik', label: 'Analitik' },
  { id: 'laporan', label: 'Laporan' },
  { id: 'monitoring', label: 'Monitoring' },
];

export function TopNav({
  activePage,
  onNavigate,
  onOpenQuickInput,
  isMonitoringRunning,
}: TopNavProps) {
  return (
    <header className="no-print bg-white border-b border-slate-200/80 sticky top-0 z-30">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-18 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('analitik')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg py-1"
        >
          <StreamlineLogoMark className="w-8 h-8" />
          <span className="font-display text-lg font-extrabold tracking-tight text-slate-900">
            STREAMLINE
          </span>
        </button>

        {/* Zone 2: Navigation Menu */}
        <nav aria-label="Navigasi Utama" className="flex items-center gap-2 sm:gap-3">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-4 sm:px-5 py-2 rounded-full text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 flex items-center gap-2 ${
                  isActive
                    ? 'bg-[#1D6CF5] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <span>{item.label}</span>
                {item.id === 'monitoring' && isMonitoringRunning && (
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isActive ? 'bg-white animate-pulse' : 'bg-blue-600 animate-pulse'
                    }`}
                    aria-label="Proses sedang berjalan"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Quick Search / New Analysis Trigger & Profile */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenQuickInput}
            title="Cari atau Analisis Influencer Baru"
            aria-label="Cari atau Analisis Influencer Baru"
            className="w-10 h-10 rounded-full bg-[#1D6CF5] hover:bg-blue-700 text-white flex items-center justify-center transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 shrink-0"
          >
            <Search className="w-4 h-4" />
          </button>

          <div className="hidden md:flex items-center gap-2.5 pl-1">
            <UserProfileAvatar className="w-9 h-9 shrink-0" />
            <div className="leading-tight text-left">
              <p className="text-[11px] text-slate-400 font-medium">Hello!</p>
              <p className="text-xs font-semibold text-slate-800 whitespace-nowrap">
                Nevrisa Attira
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
