import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { CampaignInput, PeriodKey } from '../types/analytics';
import { PERIOD_OPTIONS, PRESET_CAMPAIGNS } from '../data/simulationData';

interface CampaignInputModalProps {
  isOpen: boolean;
  initialInput: CampaignInput;
  onClose: () => void;
  onStartAnalysis: (input: CampaignInput) => void;
}

export function CampaignInputModal({
  isOpen,
  initialInput,
  onClose,
  onStartAnalysis,
}: CampaignInputModalProps) {
  const [username, setUsername] = useState(initialInput.username);
  const [campaignName, setCampaignName] = useState(initialInput.campaignName);
  const [category, setCategory] = useState(initialInput.category);
  const [period, setPeriod] = useState<PeriodKey>(initialInput.period);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStartAnalysis({
      username: username.trim() || '@nevrisasondana',
      category: category.trim() || 'Social Media Influencer',
      campaignName: campaignName.trim() || 'Brand Skintific',
      period,
    });
    onClose();
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="campaign-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xl max-w-lg w-full overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Search className="w-4 h-4 text-[#1D6CF5]" />
            <h2 id="campaign-modal-title" className="font-display text-base font-bold text-slate-900">
              Mulai Analisis Kampanye Influencer
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal input"
            className="w-8 h-8 rounded-full hover:bg-slate-100 text-slate-500 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <p className="text-xs text-slate-500 mb-2">Pilih contoh preset atau masukkan data baru:</p>
            <div className="flex flex-wrap gap-2">
              {PRESET_CAMPAIGNS.map((p) => (
                <button
                  key={p.username}
                  type="button"
                  onClick={() => {
                    setUsername(p.username);
                    setCampaignName(p.campaignName);
                    setCategory(p.category);
                    setPeriod(p.period);
                  }}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 text-xs font-medium text-slate-700 transition-colors"
                >
                  {p.username} · {p.campaignName}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="modal-username" className="block text-xs font-medium text-slate-700 mb-1.5">
              Username Influencer
            </label>
            <input
              id="modal-username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="@nevrisasondana"
              required
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div>
            <label htmlFor="modal-campaign" className="block text-xs font-medium text-slate-700 mb-1.5">
              Nama Kampanye
            </label>
            <input
              id="modal-campaign"
              type="text"
              value={campaignName}
              onChange={(e) => setCampaignName(e.target.value)}
              placeholder="Brand Skintific"
              required
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="modal-category" className="block text-xs font-medium text-slate-700 mb-1.5">
                Kategori Influencer
              </label>
              <input
                id="modal-category"
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Social Media Influencer"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label htmlFor="modal-period" className="block text-xs font-medium text-slate-700 mb-1.5">
                Periode Analisis
              </label>
              <select
                id="modal-period"
                value={period}
                onChange={(e) => setPeriod(e.target.value as PeriodKey)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {PERIOD_OPTIONS.map((opt) => (
                  <option key={opt.key} value={opt.key}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#1D6CF5] hover:bg-blue-700 text-white text-sm font-medium shadow-xs"
            >
              Mulai Analisis
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
