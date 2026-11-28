import React, { useState } from 'react';
import { ShieldAlert, Sparkles, TrendingUp, X } from 'lucide-react';
import { InfluencerAnalyticsData } from '../types/analytics';

interface DetailAnalisisModalProps {
  data: InfluencerAnalyticsData;
  isOpen: boolean;
  onClose: () => void;
}

export function DetailAnalisisModal({
  data,
  isOpen,
  onClose,
}: DetailAnalisisModalProps) {
  const [sentimentFilter, setSentimentFilter] = useState<'Semua' | 'Positif' | 'Netral' | 'Negatif'>('Semua');

  if (!isOpen) return null;

  const filteredComments =
    sentimentFilter === 'Semua'
      ? data.commentSamples
      : data.commentSamples.filter((c) => c.sentiment === sentimentFilter);

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xl max-w-3xl w-full max-h-[88vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2 id="detail-modal-title" className="font-display text-lg font-bold text-slate-900">
              Detail Analisis Influencer — {data.username}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Kampanye {data.campaignName} · Periode {data.periodLabel} · Data Simulasi
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail analisis"
            className="w-9 h-9 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Metric Summary Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-slate-200 p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <TrendingUp className="w-4 h-4 text-blue-600" />
                <span>Engagement Rate</span>
              </div>
              <div className="font-display text-2xl font-bold text-slate-900 mt-1.5 tabular-nums">
                {data.engagementRate}
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Rasio interaksi terhadap total followers
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>Estimasi Reach</span>
              </div>
              <div className="font-display text-2xl font-bold text-slate-900 mt-1.5 tabular-nums">
                {data.estimatedReach}
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Jangkauan akun unik selama kampanye
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <ShieldAlert className="w-4 h-4 text-indigo-600" />
                <span>Kualitas Audiens Asli</span>
              </div>
              <div className="font-display text-2xl font-bold text-slate-900 mt-1.5 tabular-nums">
                {data.fakeAudience.realPercentage.toFixed(1).replace('.', ',')}%
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                {data.fakeAudience.realCount} akun organik terdeteksi
              </p>
            </div>
          </div>

          {/* Fake Audience Signals */}
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900 mb-3">
              Indikator Deteksi Audiens Palsu
            </h3>
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
              {data.fakeAudience.botSignals.map((sig) => (
                <div
                  key={sig.label}
                  className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-800">{sig.label}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{sig.detail}</p>
                  </div>
                  <span className="text-xs font-semibold text-blue-700 shrink-0">
                    Risiko: {sig.severity}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* AI Sentiment Comment Samples */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <h3 className="font-display text-sm font-bold text-slate-900">
                Sampel Klasifikasi Komentar AI (Simulasi)
              </h3>
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {(['Semua', 'Positif', 'Netral', 'Negatif'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSentimentFilter(tab)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                      sentimentFilter === tab
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              {filteredComments.map((c) => (
                <div
                  key={c.id}
                  className="border border-slate-200 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-slate-800">{c.author}</span>
                      <span aria-hidden="true">·</span>
                      <span>{c.timestamp}</span>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">{c.text}</p>
                  </div>
                  <div className="text-left sm:text-right shrink-0">
                    <span
                      className={`text-xs font-semibold ${
                        c.sentiment === 'Positif'
                          ? 'text-emerald-700'
                          : c.sentiment === 'Netral'
                          ? 'text-blue-700'
                          : 'text-rose-700'
                      }`}
                    >
                      {c.sentiment}
                    </span>
                    <div className="text-[11px] text-slate-400 font-mono tabular-nums mt-0.5">
                      Confidence {c.confidence}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium transition-colors"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
