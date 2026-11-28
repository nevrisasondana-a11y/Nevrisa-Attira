import React, { useState } from 'react';
import {
  Calendar,
  ChevronDown,
  Download,
  Eye,
  Filter,
  Heart,
  MessageSquareMore,
  Play,
  Printer,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import { InfluencerAnalyticsData, PeriodKey } from '../types/analytics';
import { PERIOD_OPTIONS } from '../data/simulationData';
import { BlueStarsIcon, InfluencerAvatar } from './Avatars';
import { FakeAudiencePieChart, SentimentDonutChart } from './Charts';

interface LaporanHasilAnalisisProps {
  data: InfluencerAnalyticsData;
  onPeriodChange: (period: PeriodKey) => void;
  onOpenDetail: () => void;
  onOpenNewAnalysis: () => void;
  onNotify: (msg: string) => void;
}

export function LaporanHasilAnalisis({
  data,
  onPeriodChange,
  onOpenDetail,
  onOpenNewAnalysis,
  onNotify,
}: LaporanHasilAnalisisProps) {
  const [showSentimentNotes, setShowSentimentNotes] = useState(true);

  const handleDownloadReport = () => {
    const lines = [
      '====================================================================',
      'STREAMLINE - LAPORAN HASIL ANALISIS KAMPANYE INFLUENCER (DATA SIMULASI)',
      '====================================================================',
      `Username Influencer : ${data.username}`,
      `Kategori            : ${data.category}`,
      `Kampanye            : ${data.campaignName}`,
      `Periode Analisis    : ${data.periodLabel}`,
      `Skor Pengaruh       : ${data.influenceScore}`,
      `Engagement Rate     : ${data.engagementRate}`,
      `Estimasi Reach      : ${data.estimatedReach}`,
      '',
      '1. RINGKASAN PERFORMA',
      `   - Followers : ${data.metrics.followers.value} (${data.metrics.followers.growth})`,
      `   - Likes     : ${data.metrics.likes.value} (${data.metrics.likes.growth})`,
      `   - Komentar  : ${data.metrics.komentar.value} (${data.metrics.komentar.growth})`,
      `   - Views     : ${data.metrics.views.value} (${data.metrics.views.growth})`,
      '',
      '2. DETEKSI AUDIENS PALSU',
      `   - Akun Asli  : ${data.fakeAudience.realPercentage.toFixed(1).replace('.', ',')}% (${data.fakeAudience.realCount})`,
      `   - Akun Palsu : ${data.fakeAudience.fakePercentage.toFixed(1).replace('.', ',')}% (${data.fakeAudience.fakeCount})`,
      '',
      '3. ANALISIS SENTIMEN KOMENTAR (AI SIMULASI)',
      ...data.sentiment.map(
        (s) =>
          `   - ${s.label.padEnd(8)} : ${s.percentage.toFixed(1).replace('.', ',')}% — ${s.description}`
      ),
      '',
      '4. REKOMENDASI TIM PR & DIGITAL MARKETING',
      `   ${data.recommendation}`,
      '',
      `Diekspor pada: ${new Date().toLocaleString('id-ID')}`,
      '====================================================================',
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const slugUser = data.username.replace('@', '').replace(/[^a-zA-Z0-9_-]/g, '_');
    link.href = url;
    link.download = `Laporan_STREAMLINE_${slugUser}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    onNotify(`Laporan simulasi untuk ${data.username} berhasil diunduh.`);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1.5">
            <span className="font-medium text-blue-700">Data Simulasi</span>
            <span aria-hidden="true">·</span>
            <span>Evaluasi PR &amp; Digital Marketing</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Laporan Hasil Analisis
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Ringkasan lengkap performa dan pengaruh influencer.
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-3 shrink-0">
          <div className="relative">
            <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              aria-label="Pilih periode laporan"
              value={data.periodKey}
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

          <button
            type="button"
            onClick={onOpenNewAnalysis}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1D6CF5] hover:bg-blue-700 text-white text-xs sm:text-sm font-medium transition-colors shadow-xs whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <Filter className="w-3.5 h-3.5" />
            <span>Analisis Baru</span>
          </button>
        </div>
      </div>

      {/* Top 3 Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Influencer Profile Blue Card */}
        <div className="lg:col-span-5 bg-gradient-to-r from-[#1D6CF5] to-[#3B82F6] text-white rounded-2xl p-5 sm:p-6 flex items-center gap-4 shadow-sm print-break-inside-avoid">
          <InfluencerAvatar username={data.username} className="w-16 h-16 sm:w-20 sm:h-20" />
          <div className="min-w-0">
            <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight truncate">
              {data.username}
            </h2>
            <p className="text-xs sm:text-sm text-blue-100 mt-0.5">{data.category}</p>
            <div className="mt-2.5 inline-flex items-center bg-white text-slate-800 text-xs font-semibold px-3 py-1 rounded-full shadow-xs max-w-full truncate">
              Campaign: {data.campaignName}
            </div>
          </div>
        </div>

        {/* Periode Analisis Card */}
        <div className="lg:col-span-3 bg-white border border-slate-200/80 rounded-2xl p-5 flex flex-col justify-between print-break-inside-avoid">
          <span className="text-sm font-semibold text-slate-800">Periode Analisis</span>
          <div className="flex items-center gap-3.5 mt-3">
            <div className="w-12 h-12 rounded-xl border border-slate-200 bg-slate-50 flex flex-col items-center justify-center shrink-0 overflow-hidden">
              <span className="w-full text-[9px] font-bold bg-slate-700 text-white text-center py-0.5 uppercase tracking-wider">
                NOV
              </span>
              <span className="font-display text-sm font-bold text-slate-800 leading-tight my-auto">
                18–24
              </span>
            </div>
            <div className="font-display text-lg font-bold text-[#1D6CF5] leading-snug">
              {data.periodLabel}
            </div>
          </div>
        </div>

        {/* Skor Pengaruh Influencer Card */}
        <div className="lg:col-span-4 bg-white border border-slate-200/80 rounded-2xl p-5 flex items-center justify-between gap-4 print-break-inside-avoid">
          <div>
            <span className="text-sm font-semibold text-slate-800 block">
              Skor Pengaruh Influencer
            </span>
            <div className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mt-2 tabular-nums">
              {data.influenceScore}
            </div>
            <p className="text-xs text-slate-500 mt-1 tabular-nums">
              Engagement Rate: <span className="font-semibold text-blue-700">{data.engagementRate}</span>
            </p>
          </div>
          <BlueStarsIcon className="w-16 h-14 shrink-0" />
        </div>
      </div>

      {/* Middle 3 Analysis Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* 1. Ringkasan Performa */}
        <section className="lg:col-span-4 bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 flex flex-col justify-between print-break-inside-avoid">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900 mb-4">
              1. Ringkasan Performa
            </h3>

            <div className="divide-y divide-slate-100">
              <div className="py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-sm text-slate-700">
                  <UserPlus className="w-4 h-4 text-slate-500 shrink-0" />
                  <span>Followers</span>
                </div>
                <div className="flex items-center gap-4 tabular-nums">
                  <span className="font-display font-bold text-[#1D6CF5] text-base">
                    {data.metrics.followers.value}
                  </span>
                  <span className="text-xs font-semibold text-slate-700 w-14 text-right">
                    {data.metrics.followers.growth}
                  </span>
                </div>
              </div>

              <div className="py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-sm text-slate-700">
                  <Heart className="w-4 h-4 text-rose-500 fill-rose-500 shrink-0" />
                  <span>Likes</span>
                </div>
                <div className="flex items-center gap-4 tabular-nums">
                  <span className="font-display font-bold text-slate-900 text-base">
                    {data.metrics.likes.value}
                  </span>
                  <span className="text-xs font-semibold text-[#1D6CF5] w-14 text-right">
                    {data.metrics.likes.growth}
                  </span>
                </div>
              </div>

              <div className="py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-sm text-slate-700">
                  <MessageSquareMore className="w-4 h-4 text-slate-700 shrink-0" />
                  <span>Komentar</span>
                </div>
                <div className="flex items-center gap-4 tabular-nums">
                  <span className="font-display font-bold text-slate-900 text-base">
                    {data.metrics.komentar.value}
                  </span>
                  <span className="text-xs font-semibold text-[#1D6CF5] w-14 text-right">
                    {data.metrics.komentar.growth}
                  </span>
                </div>
              </div>

              <div className="py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-sm text-slate-700">
                  <Play className="w-4 h-4 text-slate-700 shrink-0" />
                  <span>Views</span>
                </div>
                <div className="flex items-center gap-4 tabular-nums">
                  <span className="font-display font-bold text-[#1D6CF5] text-base">
                    {data.metrics.views.value}
                  </span>
                  <span className="text-xs font-semibold text-slate-700 w-14 text-right">
                    {data.metrics.views.growth}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Estimasi Reach Kampanye</span>
            <span className="font-mono font-semibold text-slate-800 tabular-nums">
              {data.estimatedReach} akun
            </span>
          </div>
        </section>

        {/* 2. Deteksi Audiens Palsu */}
        <section className="lg:col-span-4 bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 flex flex-col justify-between print-break-inside-avoid">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900 mb-1">
              2. Deteksi Audiens Palsu
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Perbandingan akun organik asli vs akun terindikasi palsu.
            </p>
            <FakeAudiencePieChart data={data.fakeAudience} />
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
            Sebanyak{' '}
            <span className="font-semibold text-slate-900 tabular-nums">
              {data.fakeAudience.realPercentage.toFixed(1).replace('.', ',')}% ({data.fakeAudience.realCount})
            </span>{' '}
            pengikut terverifikasi sebagai audiens aktif organik berdasarkan data simulasi.
          </div>
        </section>

        {/* 3. Analisis Sentimen */}
        <section className="lg:col-span-4 bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 flex flex-col justify-between print-break-inside-avoid">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="font-display text-base font-bold text-slate-900">
                3. Analisis Sentimen
              </h3>
              <button
                type="button"
                onClick={() => setShowSentimentNotes((prev) => !prev)}
                className="no-print text-xs font-medium text-blue-600 hover:underline"
              >
                {showSentimentNotes ? 'Ringkas' : 'Detail'}
              </button>
            </div>

            <SentimentDonutChart items={data.sentiment} compact />
          </div>

          {showSentimentNotes && (
            <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
              {data.sentiment.map((item) => (
                <p key={item.key} className="text-[11px] text-slate-600 leading-snug">
                  <span className="font-semibold text-slate-800">{item.label}:</span>{' '}
                  {item.description}
                </p>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* 4. Rekomendasi & Action Buttons */}
      <section className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 print-break-inside-avoid">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1D6CF5]">
              <Sparkles className="w-4 h-4" />
              <span>4. Rekomendasi Evaluasi</span>
            </div>
            <p className="text-sm sm:text-base font-medium text-slate-800 leading-relaxed">
              {data.recommendation}
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenDetail}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1D6CF5] hover:bg-blue-700 text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <Eye className="w-4 h-4" />
              <span>Lihat Detail Analisis</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadReport}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <Download className="w-4 h-4 text-blue-600" />
              <span>Unduh Laporan</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <Printer className="w-4 h-4 text-slate-600" />
              <span>Cetak Laporan</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
