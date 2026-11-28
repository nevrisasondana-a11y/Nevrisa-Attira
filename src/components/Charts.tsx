import React, { useState } from 'react';
import { FakeAudienceStats, SentimentCategory, TimelinePoint } from '../types/analytics';

interface LineChartProps {
  data: TimelinePoint[];
  visibleSeries?: {
    followers: boolean;
    likes: boolean;
    komentar: boolean;
    views: boolean;
  };
  onToggleSeries?: (key: 'followers' | 'likes' | 'komentar' | 'views') => void;
}

const SERIES_META = [
  { key: 'followers' as const, label: 'Followers', color: '#1E40AF' },
  { key: 'likes' as const, label: 'Likes', color: '#2563EB' },
  { key: 'komentar' as const, label: 'Komentar', color: '#60A5FA' },
  { key: 'views' as const, label: 'Views', color: '#BFDBFE' },
];

export function PerformanceLineChart({
  data,
  visibleSeries = { followers: true, likes: true, komentar: true, views: true },
  onToggleSeries,
}: LineChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const width = 560;
  const height = 240;
  const padLeft = 36;
  const padRight = 18;
  const padTop = 18;
  const padBottom = 30;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const maxVal = 45;

  const getX = (idx: number) =>
    data.length <= 1 ? padLeft : padLeft + (idx / (data.length - 1)) * plotW;
  const getY = (val: number) => padTop + plotH - (Math.min(maxVal, Math.max(0, val)) / maxVal) * plotH;

  const yTicks = [0, 10, 20, 30, 40];

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="text-xs font-medium text-slate-500">
          Indeks Perkembangan Performa (Skala 0–45)
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {SERIES_META.map((s) => {
            const active = visibleSeries[s.key];
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => onToggleSeries?.(s.key)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  active
                    ? 'bg-slate-100 text-slate-800'
                    : 'bg-transparent text-slate-400 hover:text-slate-600'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: active ? s.color : '#CBD5E1' }}
                />
                <span>{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative w-full">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label="Grafik garis perkembangan performa influencer"
        >
          {/* Horizontal gridlines */}
          {yTicks.map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-slate-400 text-[10px] tabular-nums"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Hover vertical guide */}
          {hoveredIdx !== null && (
            <line
              x1={getX(hoveredIdx)}
              y1={padTop}
              x2={getX(hoveredIdx)}
              y2={padTop + plotH}
              stroke="#93C5FD"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
          )}

          {/* Lines */}
          {SERIES_META.map((s) => {
            if (!visibleSeries[s.key]) return null;
            const points = data.map((d, i) => `${getX(i)},${getY(d[s.key])}`).join(' ');
            return (
              <g key={s.key}>
                <polyline
                  fill="none"
                  stroke={s.color}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={points}
                />
                {data.map((d, i) => (
                  <circle
                    key={i}
                    cx={getX(i)}
                    cy={getY(d[s.key])}
                    r={hoveredIdx === i ? 4.5 : 2.5}
                    fill={hoveredIdx === i ? s.color : '#FFFFFF'}
                    stroke={s.color}
                    strokeWidth="2"
                  />
                ))}
              </g>
            );
          })}

          {/* X-axis labels */}
          {data.map((d, i) => (
            <text
              key={d.label}
              x={getX(i)}
              y={height - 6}
              textAnchor="middle"
              className={`text-[10px] tabular-nums ${
                hoveredIdx === i ? 'fill-blue-700 font-semibold' : 'fill-slate-500'
              }`}
            >
              {d.label}
            </text>
          ))}

          {/* Invisible hover columns for clean pointer tracking */}
          {data.map((d, i) => {
            const colWidth = plotW / Math.max(1, data.length - 1);
            const x = getX(i) - colWidth / 2;
            return (
              <rect
                key={`hit-${d.label}`}
                x={Math.max(padLeft - 10, x)}
                y={padTop}
                width={colWidth}
                height={plotH}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              />
            );
          })}
        </svg>

        {/* Tooltip */}
        {hoveredIdx !== null && data[hoveredIdx] && (
          <div
            className="absolute top-2 right-2 bg-slate-900/95 text-white rounded-lg px-3 py-2 text-xs shadow-lg pointer-events-none z-10 min-w-[140px]"
          >
            <p className="font-semibold text-blue-200 mb-1">{data[hoveredIdx].label}</p>
            <div className="space-y-0.5 tabular-nums">
              {SERIES_META.map(
                (s) =>
                  visibleSeries[s.key] && (
                    <div key={s.key} className="flex items-center justify-between gap-3">
                      <span className="flex items-center gap-1.5 text-slate-200">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: s.color }}
                        />
                        {s.label}
                      </span>
                      <span className="font-mono font-semibold">{data[hoveredIdx][s.key]}</span>
                    </div>
                  )
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface SentimentDonutProps {
  items: SentimentCategory[];
  compact?: boolean;
}

export function SentimentDonutChart({ items, compact = false }: SentimentDonutProps) {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  let cumulative = 0;

  const activeItem = items.find((i) => i.key === activeKey) ?? items[0];

  return (
    <div className={`flex ${compact ? 'flex-col sm:flex-row' : 'flex-row'} items-center justify-between gap-4 w-full`}>
      {/* Left Legend */}
      <div className="space-y-3 min-w-[130px] w-full sm:w-auto">
        {items.map((item) => {
          const isHovered = activeKey === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onMouseEnter={() => setActiveKey(item.key)}
              onMouseLeave={() => setActiveKey(null)}
              onClick={() => setActiveKey(isHovered ? null : item.key)}
              className={`w-full flex items-center justify-between gap-3 text-left px-2 py-1 rounded-md transition-colors ${
                isHovered ? 'bg-blue-50' : 'hover:bg-slate-50'
              }`}
            >
              <span className="flex items-center gap-2.5 text-sm text-slate-700 font-medium">
                <span
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span>{item.label}</span>
              </span>
              <span className="text-xs font-mono font-semibold text-slate-600 tabular-nums">
                {item.percentage.toFixed(1).replace('.', ',')}%
              </span>
            </button>
          );
        })}
      </div>

      {/* Right Donut SVG */}
      <div className="relative w-44 h-44 shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 160 160" className="w-full h-full -rotate-90" role="img" aria-label="Diagram donat analisis sentimen">
          {items.map((item) => {
            const dashLength = (item.percentage / 100) * circumference;
            const dashOffset = -cumulative;
            cumulative += dashLength;
            const isActive = activeKey === item.key;

            return (
              <circle
                key={item.key}
                cx="80"
                cy="80"
                r={radius}
                fill="transparent"
                stroke={item.color}
                strokeWidth={isActive ? 26 : 22}
                strokeDasharray={`${dashLength} ${circumference}`}
                strokeDashoffset={dashOffset}
                className="transition-all duration-200 cursor-pointer"
                onMouseEnter={() => setActiveKey(item.key)}
                onMouseLeave={() => setActiveKey(null)}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-4">
          <span className="text-[11px] font-medium text-slate-400">
            {activeItem.label}
          </span>
          <span className="font-display text-lg font-bold text-slate-900 tabular-nums">
            {activeItem.percentage.toFixed(1).replace('.', ',')}%
          </span>
        </div>
      </div>
    </div>
  );
}

export function FakeAudiencePieChart({ data }: { data: FakeAudienceStats }) {
  const [hovered, setHovered] = useState<'real' | 'fake' | null>(null);

  const cx = 75;
  const cy = 75;
  const r = 60;

  const realAngle = (data.realPercentage / 100) * 360;
  const startRad = (-90 * Math.PI) / 180;
  const midRad = ((-90 + realAngle) * Math.PI) / 180;

  const x1 = cx + r * Math.cos(startRad);
  const y1 = cy + r * Math.sin(startRad);
  const x2 = cx + r * Math.cos(midRad);
  const y2 = cy + r * Math.sin(midRad);

  const largeArcReal = realAngle > 180 ? 1 : 0;
  const largeArcFake = 360 - realAngle > 180 ? 1 : 0;

  const realPath = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArcReal} 1 ${x2} ${y2} Z`;
  const fakePath = `M ${cx} ${cy} L ${x2} ${y2} A ${r} ${r} 0 ${largeArcFake} 1 ${x1} ${y1} Z`;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-40 h-40">
        <svg viewBox="0 0 150 150" className="w-full h-full" role="img" aria-label="Diagram lingkaran deteksi audiens palsu">
          <path
            d={realPath}
            fill="#7C6BF2"
            stroke="#FFFFFF"
            strokeWidth="2"
            className="transition-transform duration-150 origin-center cursor-pointer"
            style={{
              transform: hovered === 'real' ? 'scale(1.04)' : 'scale(1)',
            }}
            onMouseEnter={() => setHovered('real')}
            onMouseLeave={() => setHovered(null)}
          />
          <path
            d={fakePath}
            fill="#F3A4AE"
            stroke="#FFFFFF"
            strokeWidth="2"
            className="transition-transform duration-150 origin-center cursor-pointer"
            style={{
              transform: hovered === 'fake' ? 'scale(1.04)' : 'scale(1)',
            }}
            onMouseEnter={() => setHovered('fake')}
            onMouseLeave={() => setHovered(null)}
          />
        </svg>

        {hovered && (
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[11px] px-2.5 py-1 rounded-md shadow whitespace-nowrap pointer-events-none tabular-nums">
            {hovered === 'real'
              ? `Akun Asli: ${data.realPercentage.toFixed(1).replace('.', ',')}% (${data.realCount})`
              : `Akun Palsu: ${data.fakePercentage.toFixed(1).replace('.', ',')}% (${data.fakeCount})`}
          </div>
        )}
      </div>

      <div className="flex items-center justify-center gap-5 mt-3 w-full">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onMouseEnter={() => setHovered('real')}
          onMouseLeave={() => setHovered(null)}
        >
          <span className="w-3 h-3 rounded-full bg-[#7C6BF2] shrink-0" />
          <div className="text-xs">
            <span className="text-slate-600 font-medium">Akun Asli </span>
            <span className="font-mono font-semibold text-slate-900 tabular-nums">
              {data.realPercentage.toFixed(1).replace('.', ',')}%
            </span>
          </div>
        </div>

        <div
          className="flex items-center gap-2 cursor-pointer"
          onMouseEnter={() => setHovered('fake')}
          onMouseLeave={() => setHovered(null)}
        >
          <span className="w-3 h-3 rounded-full bg-[#F3A4AE] shrink-0" />
          <div className="text-xs">
            <span className="text-slate-600 font-medium">Akun Palsu </span>
            <span className="font-mono font-semibold text-slate-900 tabular-nums">
              {data.fakePercentage.toFixed(1).replace('.', ',')}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
