import React, { useState } from 'react';
import {
  Calendar,
  ChevronDown,
  Filter,
  Heart,
  MessageSquareMore,
  Play,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {
  CampaignInput,
  InfluencerAnalyticsData,
  PeriodKey,
} from '../types/analytics';
import { PERIOD_OPTIONS, PRESET_CAMPAIGNS } from '../data/simulationData';
import { PerformanceLineChart, SentimentDonutChart } from './Charts';

interface DashboardAnalitikProps {
  data: InfluencerAnalyticsData;
  campaignInput: CampaignInput;
  onPeriodChange: (period: PeriodKey) => void;
  onStartAnalysis: (input: CampaignInput) => void;
}

export function DashboardAnalitik({
  data,
  campaignInput,
  onPeriodChange,
  onStartAnalysis,
}: DashboardAnalitikProps) {
  const [username, setUsername] = useState(campaignInput.username);
  const [campaignName, setCampaignName] = useState(campaignInput.campaignName);
  const [formPeriod, setFormPeriod] = useState<PeriodKey>(campaignInput.period);
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [visibleSeries, setVisibleSeries] = useState({
    followers: true,
    likes: true,
    komentar: true,
    views: true,
  });

  const handleToggleSeries = (key: 'followers' | 'likes' | 'komentar' | 'views') => {
    setVisibleSeries((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      if (!Object.values(next).some(Boolean)) return prev;
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStartAnalysis({
      username: username.trim() || '@nevrisasondana',
      category: campaignInput.category || 'Social Media Influencer',
      campaignName: campaignName.trim() || 'Brand Skintific',
      period: formPeriod,
    });
  };

  const applyPreset = (preset: CampaignInput) => {
    setUsername(preset.username);
    setCampaignName(preset.campaignName);
    setFormPeriod(preset.period);
  };

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1.5">
            <span className="font-medium text-blue-700">Data Simulasi</span>
            <span aria-hidden="true">·</span>
            <span>{data.username}</span>
            <span aria-hidden="true">·</span>
            <span>{data.campaignName}</span>
            <span aria-hidden="true">·</span>
            <span>{data.periodLabel}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Dashboard Analitik
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Monitor your business performance in real-time.
          </p>
        </div>

        {/* Period & Filter Controls */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="relative">
            <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              aria-label="Filter periode waktu"
              value={data.periodKey}
              onChange={(e) => onPeriodChange(e.target.value as PeriodKey)}
              className="appearance-none bg-white border border-slate-200 text-slate-700 text-xs sm:text-sm font-medium rounded-full pl-9 pr-8 py-2 shadow-xs hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 cursor-pointer"
            >
              {PERIOD_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <button
            type="button"
            onClick={() => setShowFilterPanel((prev) => !prev)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              showFilterPanel
                ? 'bg-slate-900 text-white'
                : 'bg-[#1D6CF5] hover:bg-blue-700 text-white shadow-xs'
            }`}
          >
            <Filter className="w-3.5 h-3.5" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* Expandable Filter Panel */}
      {showFilterPanel && (
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-sm text-slate-700">
            <SlidersHorizontal className="w-4 h-4 text-blue-600 shrink-0" />
            <span className="font-medium">Tampilkan Metrik Grafik:</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { key: 'followers', label: 'Followers' },
                { key: 'likes', label: 'Likes' },
                { key: 'komentar', label: 'Komentar' },
                { key: 'views', label: 'Views' },
              ] as const
            ).map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => handleToggleSeries(item.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  visibleSeries[item.key]
                    ? 'bg-blue-50 border-blue-200 text-blue-700'
                    : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 4 Main KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {/* 1. Followers (Featured Blue Card) */}
        <div className="bg-[#1D6CF5] text-white rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[144px]">
          <div className="flex items-start justify-between gap-3">
            <span className="text-sm font-medium text-blue-100">
              {data.metrics.followers.label}
            </span>
            <div className="w-9 h-9 rounded-full bg-white text-slate-900 flex items-center justify-center shrink-0">
              <UserCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="font-display text-3xl font-bold tracking-tight tabular-nums">
              {data.metrics.followers.value}
            </div>
            <div className="text-xs font-medium text-blue-100 mt-1 tabular-nums">
              {data.metrics.followers.growth}
            </div>
          </div>
        </div>

        {/* 2. Likes */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 flex flex-col justify-between min-h-[144px]">
          <div className="flex items-start justify-between gap-3">
            <span className="text-sm font-medium text-slate-500">
              {data.metrics.likes.label}
            </span>
            <div className="w-9 h-9 rounded-full bg-rose-600 text-white flex items-center justify-center shrink-0">
              <Heart className="w-4 h-4 fill-current" />
            </div>
          </div>
          <div className="mt-4">
            <div className="font-display text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
              {data.metrics.likes.value}
            </div>
            <div className="text-xs font-semibold text-[#1D6CF5] mt-1 tabular-nums">
              {data.metrics.likes.growth}
            </div>
          </div>
        </div>

        {/* 3. Komentar */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 flex flex-col justify-between min-h-[144px]">
          <div className="flex items-start justify-between gap-3">
            <span className="text-sm font-medium text-slate-500">
              {data.metrics.komentar.label}
            </span>
            <div className="w-9 h-9 rounded-full bg-[#3B82F6] text-white flex items-center justify-center shrink-0">
              <MessageSquareMore className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="font-display text-3xl font-bold tracking-tight text-[#1D6CF5] tabular-nums">
              {data.metrics.komentar.value}
            </div>
            <div className="text-xs font-semibold text-slate-800 mt-1 tabular-nums">
              {data.metrics.komentar.growth}{' '}
              <span className="font-normal text-slate-500">
                {data.metrics.komentar.growthSubtext ?? ''}
              </span>
            </div>
          </div>
        </div>

        {/* 4. Views */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 flex flex-col justify-between min-h-[144px]">
          <div className="flex items-start justify-between gap-3">
            <span className="text-sm font-medium text-slate-500">
              {data.metrics.views.label}
            </span>
            <div className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center shrink-0">
              <Play className="w-4 h-4 fill-current ml-0.5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="font-display text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
              {data.metrics.views.value}
            </div>
            <div className="text-xs font-semibold text-slate-800 mt-1 tabular-nums">
              {data.metrics.views.growth}
            </div>
          </div>
        </div>
      </div>

      {/* Main Visualization Row: Line Chart + Sentiment Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Line Chart */}
        <section className="lg:col-span-7 bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
          <div className="mb-2">
            <h2 className="font-display text-base font-semibold text-slate-900">
              Perkembangan Performa Influencer
            </h2>
          </div>
          <PerformanceLineChart
            data={data.timeline}
            visibleSeries={visibleSeries}
            onToggleSeries={handleToggleSeries}
          />
        </section>

        {/* Sentiment Donut */}
        <section className="lg:col-span-5 bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900">
                Analisis Sentimen
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Klasifikasi komentar otomatis menggunakan simulasi AI
              </p>
            </div>
          </div>
          <div className="my-auto py-2">
            <SentimentDonutChart items={data.sentiment} />
          </div>
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Total komentar dianalisis</span>
            <span className="font-mono font-semibold text-slate-800 tabular-nums">
              {data.metrics.komentar.value} komentar
            </span>
          </div>
        </section>
      </div>

      {/* Input Data Influencer & Kampanye Section */}
      <section className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="font-display text-base font-semibold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#1D6CF5]" />
              <span>Input Data Influencer &amp; Kampanye</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Masukkan akun influencer dan nama kampanye untuk menjalankan simulasi analisis real-time.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-400">Contoh cepat:</span>
            {PRESET_CAMPAIGNS.map((preset) => (
              <button
                key={preset.username}
                type="button"
                onClick={() => applyPreset(preset)}
                className="text-blue-600 hover:text-blue-800 hover:underline font-medium whitespace-nowrap"
              >
                {preset.username}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-4">
            <label
              htmlFor="dashboard-username"
              className="block text-xs font-medium text-slate-700 mb-1.5"
            >
              Username Influencer
            </label>
            <input
              id="dashboard-username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="@nevrisasondana"
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
            />
          </div>

          <div className="md:col-span-4">
            <label
              htmlFor="dashboard-campaign"
              className="block text-xs font-medium text-slate-700 mb-1.5"
            >
              Nama Kampanye
            </label>
            <input
              id="dashboard-campaign"
              type="text"
              value={campaignName}
              onChange={(e) => setCampaignName(e.target.value)}
              placeholder="Brand Skintific"
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
            />
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="dashboard-period"
              className="block text-xs font-medium text-slate-700 mb-1.5"
            >
              Periode Analisis
            </label>
            <select
              id="dashboard-period"
              value={formPeriod}
              onChange={(e) => setFormPeriod(e.target.value as PeriodKey)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {PERIOD_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {opt.shortLabel}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full bg-[#1D6CF5] hover:bg-blue-700 text-white font-medium text-sm px-4 py-2.5 rounded-xl transition-colors shadow-xs whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Mulai Analisis
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
