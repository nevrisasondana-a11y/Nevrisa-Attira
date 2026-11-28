import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { CampaignInput, PageId, PeriodKey } from './types/analytics';
import { DEFAULT_CAMPAIGN, generateAnalyticsData } from './data/simulationData';
import { TopNav } from './components/TopNav';
import { DashboardAnalitik } from './components/DashboardAnalitik';
import { LaporanHasilAnalisis } from './components/LaporanHasilAnalisis';
import { ProsesAnalisisMonitoring } from './components/ProsesAnalisisMonitoring';
import { DetailAnalisisModal } from './components/DetailAnalisisModal';
import { CampaignInputModal } from './components/CampaignInputModal';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('analitik');
  const [campaignInput, setCampaignInput] = useState<CampaignInput>(DEFAULT_CAMPAIGN);

  // Monitoring simulation state
  const [progress, setProgress] = useState<number>(60);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [shouldAutoRedirect, setShouldAutoRedirect] = useState<boolean>(false);
  const hasStartedMonitoringTabRef = useRef<boolean>(false);

  // Modals & Toast
  const [isDetailOpen, setIsDetailOpen] = useState<boolean>(false);
  const [isQuickInputOpen, setIsQuickInputOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const analyticsData = useMemo(
    () => generateAnalyticsData(campaignInput),
    [campaignInput]
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => {
      setToastMessage(null);
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  // Automatic progress ticker when monitoring is active
  useEffect(() => {
    if (!isRunning || isPaused) return;
    if (progress >= 100) {
      setIsRunning(false);
      return;
    }

    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        const next = Math.min(100, prev + 2);
        return next;
      });
    }, 110);

    return () => window.clearInterval(interval);
  }, [isRunning, isPaused, progress]);

  // Completion notification + auto-redirect to Laporan
  useEffect(() => {
    if (progress === 100 && shouldAutoRedirect) {
      setIsRunning(false);
      showToast('Analisis berhasil! Menampilkan Laporan Hasil Analisis.');
      const redirectTimer = window.setTimeout(() => {
        setActivePage('laporan');
        setShouldAutoRedirect(false);
      }, 1200);
      return () => window.clearTimeout(redirectTimer);
    }
  }, [progress, shouldAutoRedirect]);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    if (page === 'monitoring' && !hasStartedMonitoringTabRef.current && !isRunning) {
      hasStartedMonitoringTabRef.current = true;
      setProgress(0);
      setIsPaused(false);
      setIsRunning(true);
      setShouldAutoRedirect(true);
    }
  };

  const handlePeriodChange = (period: PeriodKey) => {
    setCampaignInput((prev) => ({ ...prev, period }));
  };

  const handleStartAnalysis = (input: CampaignInput) => {
    hasStartedMonitoringTabRef.current = true;
    setCampaignInput(input);
    setProgress(0);
    setIsPaused(false);
    setIsRunning(true);
    setShouldAutoRedirect(true);
    setActivePage('monitoring');
  };

  const handleRestartMonitoring = () => {
    hasStartedMonitoringTabRef.current = true;
    setProgress(0);
    setIsPaused(false);
    setIsRunning(true);
    setShouldAutoRedirect(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6FA] text-slate-900">
      <TopNav
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenQuickInput={() => setIsQuickInputOpen(true)}
        isMonitoringRunning={isRunning && !isPaused}
      />

      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-8 py-6 sm:py-8">
        {activePage === 'analitik' && (
          <DashboardAnalitik
            data={analyticsData}
            campaignInput={campaignInput}
            onPeriodChange={handlePeriodChange}
            onStartAnalysis={handleStartAnalysis}
          />
        )}

        {activePage === 'laporan' && (
          <LaporanHasilAnalisis
            data={analyticsData}
            onPeriodChange={handlePeriodChange}
            onOpenDetail={() => setIsDetailOpen(true)}
            onOpenNewAnalysis={() => setIsQuickInputOpen(true)}
            onNotify={showToast}
          />
        )}

        {activePage === 'monitoring' && (
          <ProsesAnalisisMonitoring
            progress={progress}
            isRunning={isRunning}
            isPaused={isPaused}
            campaignInput={campaignInput}
            onPeriodChange={handlePeriodChange}
            onTogglePause={() => setIsPaused((p) => !p)}
            onRestart={handleRestartMonitoring}
            onGoToReport={() => setActivePage('laporan')}
          />
        )}
      </main>

      <footer className="no-print border-t border-slate-200/70 bg-white/60 py-4 px-4 sm:px-8">
        <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>STREAMLINE — Influencer Campaign Analytics Dashboard</span>
          <span>Data Simulasi · Public Relations &amp; Digital Marketing</span>
        </div>
      </footer>

      {/* Modals */}
      <DetailAnalisisModal
        data={analyticsData}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
      />

      <CampaignInputModal
        isOpen={isQuickInputOpen}
        initialInput={campaignInput}
        onClose={() => setIsQuickInputOpen(false)}
        onStartAnalysis={handleStartAnalysis}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-3 max-w-md"
        >
          <CheckCircle2 className="w-5 h-5 text-[#65C431] shrink-0" />
          <p className="text-xs sm:text-sm font-medium">{toastMessage}</p>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Tutup notifikasi"
            className="text-slate-400 hover:text-white ml-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
