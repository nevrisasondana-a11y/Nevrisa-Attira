import React from 'react';
import {
  ArrowRight,
  BrainCircuit,
  Calendar,
  Check,
  ChevronDown,
  Hourglass,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { CampaignInput, PeriodKey } from '../types/analytics';
import { MONITORING_STAGES, PERIOD_OPTIONS } from '../data/simulationData';

interface ProsesAnalisisMonitoringProps {
  progress: number;
  isRunning: boolean;
  isPaused: boolean;
  campaignInput: CampaignInput;
  onPeriodChange: (period: PeriodKey) => void;
  onTogglePause: () => void;
  onRestart: () => void;
  onGoToReport: () => void;
}

export function ProsesAnalisisMonitoring({
  progress,
  isRunning,
  isPaused,
  campaignInput,
  onPeriodChange,
  onTogglePause,
  onRestart,
  onGoToReport,
}: ProsesAnalisisMonitoringProps) {
  const getEstimateLabel = () => {
    if (progress >= 100) return 'Selesai';
    if (progress >= 75) return '±15 Detik';
    if (progress >= 45) return '±1 Menit';
    return '±1 Menit';
  };

  const periodObj =
    PERIOD_OPTIONS.find((p) => p.key === campaignInput.period) ?? PERIOD_OPTIONS[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1.5">
            <span className="font-medium text-blue-700">Data Simulasi</span>
            <span aria-hidden="true">·</span>
            <span>{campaignInput.username}</span>
            <span aria-hidden="true">·</span>
            <span>{campaignInput.campaignName}</span>
            <span aria-hidden="true">·</span>
            <span>{periodObj.label}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Proses Analisis Berlangsung
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Pantau setiap tahap analisis secara real-time.
          </p>
        </div>

        {/* Period & Simulation Controls */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="relative">
            <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              aria-label="Filter periode monitoring"
              value={campaignInput.period}
              onChange={(e) => onPeriodChange(e.target.value as PeriodKey)}
              className="appearance-none bg-white border border-slate-200 text-slate-700 text-xs sm:text-sm font-medium rounded-full pl-9 pr-8 py-2 shadow-xs hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer"
            >
              {PERIOD_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {opt.shortLabel}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {progress < 100 && (
            <button
              type="button"
              onClick={onTogglePause}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {isPaused ? (
                <>
                  <Play className="w-3.5 h-3.5 text-blue-600" />
                  <span>Lanjutkan</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5 text-slate-600" />
                  <span>Jeda</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1D6CF5] hover:bg-blue-700 text-white text-xs sm:text-sm font-medium transition-colors shadow-xs whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{progress >= 100 ? 'Analisis Ulang' : 'Reset'}</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Timeline Card */}
        <section className="lg:col-span-7 bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-7">
          <ol className="relative space-y-7">
            {MONITORING_STAGES.map((stage, index) => {
              const isCompleted = progress >= stage.thresholdComplete;
              const isActive =
                !isCompleted &&
                progress >= stage.thresholdStart &&
                progress < 100;
              const isLast = index === MONITORING_STAGES.length - 1;

              return (
                <li key={stage.id} className="relative pl-8">
                  {/* Vertical connecting line */}
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className={`absolute left-[11px] top-6 bottom-[-28px] w-[2px] transition-colors duration-300 ${
                        isCompleted ? 'bg-[#65C431]' : 'bg-slate-200'
                      }`}
                    />
                  )}

                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors duration-300 ${
                      isCompleted
                        ? 'border-[#65C431] bg-emerald-50'
                        : isActive
                        ? 'border-[#1D6CF5] bg-blue-50'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        isCompleted
                          ? 'bg-[#65C431]'
                          : isActive
                          ? 'bg-[#1D6CF5] animate-pulse'
                          : 'bg-slate-300'
                      }`}
                    />
                  </span>

                  {/* Row Content */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h2
                        className={`font-display text-base font-bold transition-colors ${
                          isCompleted || isActive ? 'text-slate-900' : 'text-slate-500'
                        }`}
                      >
                        {stage.title}
                      </h2>
                      <p
                        className={`text-xs sm:text-sm mt-0.5 font-medium ${
                          isCompleted || isActive ? 'text-[#1D6CF5]' : 'text-slate-400'
                        }`}
                      >
                        {stage.description}
                      </p>
                    </div>

                    {/* Status Indicator on Right */}
                    <div className="shrink-0 flex items-center">
                      {isCompleted ? (
                        <div
                          className="w-9 h-9 rounded-full bg-[#65C431] text-white flex items-center justify-center shadow-xs"
                          title="Tahap Selesai"
                        >
                          <Check className="w-5 h-5 stroke-[2.75]" />
                        </div>
                      ) : isActive ? (
                        <span className="text-xs font-semibold text-[#1D6CF5] whitespace-nowrap">
                          {isPaused ? 'Dijeda...' : 'Sedang Proses...'}
                        </span>
                      ) : (
                        <span className="text-xs font-medium text-slate-400 whitespace-nowrap">
                          Menunggu
                        </span>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Right Status Stack */}
        <aside className="lg:col-span-5 space-y-5">
          {/* Card 1: Estimasi Selesai */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6">
            <h3 className="font-display text-sm font-bold text-slate-800 text-center sm:text-left">
              Estimasi Selesai
            </h3>
            <div className="mt-4 flex items-center justify-center sm:justify-start gap-4">
              <div className="w-14 h-14 rounded-full border-2 border-slate-800 flex items-center justify-center shrink-0">
                <Hourglass
                  className={`w-6 h-6 text-slate-800 ${
                    isRunning && !isPaused && progress < 100 ? 'animate-pulse' : ''
                  }`}
                />
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                  {getEstimateLabel()}
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  {progress >= 100
                    ? 'Seluruh tahapan selesai diproses'
                    : isPaused
                    ? 'Simulasi dijeda sementara'
                    : 'Status: Sedang Diproses'}
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: Progress Bar */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-sm font-bold text-slate-800">Progress</h3>
              <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                {progress}%
              </span>
            </div>
            <div
              className="w-full h-5 rounded-full bg-blue-100 overflow-hidden"
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] transition-all duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-xs text-slate-500">
              <span>Status: {progress >= 100 ? 'Selesai' : isPaused ? 'Dijeda' : 'Sedang Diproses'}</span>
              <span className="tabular-nums">
                Tahap {Math.min(5, Math.max(1, Math.ceil((progress + 1) / 20)))} dari 5
              </span>
            </div>
          </div>

          {/* Card 3: Info Box */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#1D6CF5] flex items-center justify-center shrink-0">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <p className="text-sm font-medium text-[#1D6CF5] leading-snug">
              Setelah selesai, hasil analisis akan langsung ditampilkan di dashboard.
            </p>
          </div>

          {/* Action button when finished */}
          {progress >= 100 && (
            <button
              type="button"
              onClick={onGoToReport}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#1D6CF5] hover:bg-blue-700 text-white font-medium text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <span>Buka Laporan Hasil Analisis</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </aside>
      </div>
    </div>
  );
}
