import {
  CampaignInput,
  CommentSample,
  InfluencerAnalyticsData,
  PeriodKey,
} from '../types/analytics';

export const PERIOD_OPTIONS: { key: PeriodKey; label: string; shortLabel: string }[] = [
  { key: '18-24-nov', label: '18–24 November', shortLabel: '18–24 Nov' },
  { key: 'this-month', label: 'Bulan Ini (November)', shortLabel: 'This Month' },
  { key: 'last-7-days', label: '7 Hari Terakhir', shortLabel: '7 Hari' },
  { key: 'last-3-months', label: '3 Bulan Terakhir', shortLabel: '3 Bulan' },
];

export const DEFAULT_CAMPAIGN: CampaignInput = {
  username: '@nevrisasondana',
  category: 'Social Media Influencer',
  campaignName: 'Brand Skintific',
  period: '18-24-nov',
};

export const PRESET_CAMPAIGNS: CampaignInput[] = [
  DEFAULT_CAMPAIGN,
  {
    username: '@alifia.beauty',
    category: 'Beauty & Skincare Creator',
    campaignName: 'Wardah UV Shield Series',
    period: 'this-month',
  },
  {
    username: '@rafi_pratama',
    category: 'Lifestyle & Tech Reviewer',
    campaignName: 'Somethinc Ceramic Skin',
    period: 'last-7-days',
  },
];

export const MONITORING_STAGES = [
  {
    id: 1,
    title: 'Pengambilan Data',
    description: 'Mengambil data followers, likes, komentar, dan views.',
    thresholdStart: 0,
    thresholdComplete: 20,
  },
  {
    id: 2,
    title: 'Pembersihan Data',
    description: 'Menghapus data duplikat dan spam.',
    thresholdStart: 20,
    thresholdComplete: 40,
  },
  {
    id: 3,
    title: 'Analisis Metrik',
    description: 'Menghitung engagement rate dan reach.',
    thresholdStart: 40,
    thresholdComplete: 65,
  },
  {
    id: 4,
    title: 'Analisis Sentimen AI',
    description: 'Mengklasifikasikan komentar menjadi sentimen positif, netral, dan negatif.',
    thresholdStart: 65,
    thresholdComplete: 85,
  },
  {
    id: 5,
    title: 'Deteksi Audiens Palsu',
    description: 'Mengidentifikasi indikasi akun palsu berdasarkan data simulasi.',
    thresholdStart: 85,
    thresholdComplete: 100,
  },
];

function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

function formatCompactId(num: number): string {
  if (num >= 1_000_000) {
    return `${(num / 1_000_000).toFixed(1).replace('.', ',')}M`;
  }
  if (num >= 1_000) {
    const k = num / 1_000;
    if (k >= 10) {
      return `${Math.round(k)}K`;
    }
    return `${k.toFixed(1).replace('.', ',')}K`;
  }
  return `${num}`;
}

function formatComma(num: number, decimals = 1): string {
  return num.toFixed(decimals).replace('.', ',');
}

export function generateAnalyticsData(config: CampaignInput): InfluencerAnalyticsData {
  const cleanUsername = config.username.trim().startsWith('@')
    ? config.username.trim()
    : `@${config.username.trim() || 'nevrisasondana'}`;
  const cleanCampaign = config.campaignName.trim() || 'Brand Skintific';
  const cleanCategory = config.category.trim() || 'Social Media Influencer';

  const isDefaultUser =
    cleanUsername.toLowerCase() === '@nevrisasondana' &&
    cleanCampaign.toLowerCase() === 'brand skintific';

  const periodObj =
    PERIOD_OPTIONS.find((p) => p.key === config.period) ?? PERIOD_OPTIONS[0];

  const periodMultiplier: Record<PeriodKey, number> = {
    '18-24-nov': 1.0,
    'this-month': 1.18,
    'last-7-days': 0.86,
    'last-3-months': 1.45,
  };

  const mult = periodMultiplier[config.period];

  // Exact reference numbers when default @nevrisasondana + Brand Skintific + 18-24 Nov
  let followersNum = 400_000;
  let likesNum = 23_000;
  let commentsNum = 1_100;
  let viewsNum = 318_000;

  let followersGrowth = 6.4;
  let likesGrowth = 14.2;
  let commentsGrowth = 18.7;
  let viewsGrowth = 22.1;

  let scoreNum = 9.1;
  let posPct = 69.4;
  let netPct = 20.4;
  let negPct = 10.2;
  let realPct = 88.4;

  if (!isDefaultUser) {
    const seed = hashString(`${cleanUsername.toLowerCase()}|${cleanCampaign.toLowerCase()}`);
    followersNum = Math.round((180 + (seed % 520)) * 1_000);
    likesNum = Math.round(followersNum * (0.045 + ((seed >> 3) % 35) / 1000));
    commentsNum = Math.round(likesNum * (0.042 + ((seed >> 5) % 25) / 1000));
    viewsNum = Math.round(followersNum * (0.68 + ((seed >> 7) % 45) / 100));

    followersGrowth = Number((3.8 + ((seed >> 2) % 90) / 10).toFixed(1));
    likesGrowth = Number((8.4 + ((seed >> 4) % 140) / 10).toFixed(1));
    commentsGrowth = Number((9.5 + ((seed >> 6) % 160) / 10).toFixed(1));
    viewsGrowth = Number((12.0 + ((seed >> 8) % 210) / 10).toFixed(1));

    scoreNum = Number((7.8 + ((seed >> 9) % 19) / 10).toFixed(1));
    posPct = Number((58.0 + ((seed >> 10) % 180) / 10).toFixed(1));
    negPct = Number((6.5 + ((seed >> 11) % 95) / 10).toFixed(1));
    netPct = Number((100 - posPct - negPct).toFixed(1));
    realPct = Number((81.5 + ((seed >> 12) % 130) / 10).toFixed(1));
  }

  // Apply period variation if user switches away from 18-24-nov on default or custom
  if (config.period !== '18-24-nov') {
    if (config.period === 'this-month') {
      followersNum = Math.round(followersNum * 1.03);
      likesNum = Math.round(likesNum * 1.35);
      commentsNum = Math.round(commentsNum * 1.28);
      viewsNum = Math.round(viewsNum * 1.42);
      followersGrowth = Number((followersGrowth + 1.4).toFixed(1));
      likesGrowth = Number((likesGrowth + 2.1).toFixed(1));
      commentsGrowth = Number((commentsGrowth + 1.6).toFixed(1));
      viewsGrowth = Number((viewsGrowth + 3.4).toFixed(1));
    } else if (config.period === 'last-7-days') {
      likesNum = Math.round(likesNum * 0.88);
      commentsNum = Math.round(commentsNum * 0.91);
      viewsNum = Math.round(viewsNum * 0.84);
      followersGrowth = Number(Math.max(2.1, followersGrowth - 1.2).toFixed(1));
      likesGrowth = Number(Math.max(4.0, likesGrowth - 2.4).toFixed(1));
    } else if (config.period === 'last-3-months') {
      followersNum = Math.round(followersNum * 1.09);
      likesNum = Math.round(likesNum * 2.85);
      commentsNum = Math.round(commentsNum * 2.64);
      viewsNum = Math.round(viewsNum * 3.12);
      followersGrowth = Number((followersGrowth + 4.8).toFixed(1));
      likesGrowth = Number((likesGrowth + 6.2).toFixed(1));
      commentsGrowth = Number((commentsGrowth + 5.1).toFixed(1));
      viewsGrowth = Number((viewsGrowth + 8.7).toFixed(1));
    }
  }

  const fakePct = Number((100 - realPct).toFixed(1));
  const engagementRateNum = ((likesNum + commentsNum) / followersNum) * 100;

  const timelineLabelsByPeriod: Record<PeriodKey, string[]> = {
    '18-24-nov': ['18 Nov', '19 Nov', '20 Nov', '21 Nov', '22 Nov', '23 Nov', '24 Nov'],
    'this-month': ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    'last-7-days': ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
    'last-3-months': ['Sep M1', 'Sep M3', 'Okt M1', 'Okt M3', 'Nov M1', 'Nov M2', 'Nov M4'],
  };

  const labels = timelineLabelsByPeriod[config.period];
  const baseCurves = [
    [12, 19, 26, 23, 33, 35, 39],
    [2, 16, 38, 30, 32, 40, 39],
    [14, 24, 30, 39, 34, 28, 34],
    [8, 5, 20, 15, 39, 32, 39],
  ];

  const offset = isDefaultUser ? 0 : (hashString(cleanUsername) % 5) - 2;
  const timeline = labels.map((label, idx) => ({
    label,
    followers: Math.max(4, Math.min(44, Math.round(baseCurves[0][idx] * (0.95 + mult * 0.05) + offset))),
    likes: Math.max(2, Math.min(44, Math.round(baseCurves[1][idx] + offset))),
    komentar: Math.max(4, Math.min(44, Math.round(baseCurves[2][idx] - offset))),
    views: Math.max(3, Math.min(44, Math.round(baseCurves[3][idx] + offset))),
  }));

  const realCountNum = Math.round((followersNum * realPct) / 100);
  const fakeCountNum = followersNum - realCountNum;

  const totalCommentsAnalyzed = commentsNum;
  const posCount = Math.round((totalCommentsAnalyzed * posPct) / 100);
  const netCount = Math.round((totalCommentsAnalyzed * netPct) / 100);
  const negCount = Math.max(0, totalCommentsAnalyzed - posCount - netCount);

  const recommendation =
    scoreNum >= 8.5
      ? `Influencer ini memiliki performa yang baik dengan tingkat engagement yang positif (${formatComma(engagementRateNum, 2)}%) dan kualitas audiens asli tinggi (${formatComma(realPct)}%). Disarankan untuk tetap bekerja sama pada kampanye ${cleanCampaign} maupun kampanye serupa.`
      : `Influencer ini menunjukkan performa stabil untuk kampanye ${cleanCampaign} dengan sentimen positif sebesar ${formatComma(posPct)}%. Disarankan untuk mengoptimalkan format video pendek guna meningkatkan rasio interaksi lebih lanjut.`;

  const commentSamples: CommentSample[] = [
    {
      id: 'c1',
      author: '@nadia.ksm',
      text: `Review ${cleanCampaign} dari ${cleanUsername} jujur banget, teksturnya kelihatan ringan dan hasilnya natural!`,
      sentiment: 'Positif',
      confidence: 96,
      timestamp: '2 jam lalu',
    },
    {
      id: 'c2',
      author: '@putri_ayu99',
      text: `Langsung checkout habis nonton konten ini, cocok banget sama tipe kulitku.`,
      sentiment: 'Positif',
      confidence: 94,
      timestamp: '4 jam lalu',
    },
    {
      id: 'c3',
      author: '@rizky.hidayat',
      text: `Beli varian yang mana ya kak untuk kulit kombinasi? Mohon info link keranjangnya.`,
      sentiment: 'Netral',
      confidence: 88,
      timestamp: '5 jam lalu',
    },
    {
      id: 'c4',
      author: '@dianapuspita_',
      text: `Harga promo ${cleanCampaign} berlaku sampai tanggal berapa min?`,
      sentiment: 'Netral',
      confidence: 85,
      timestamp: '7 jam lalu',
    },
    {
      id: 'c5',
      author: '@ferdi.anjas',
      text: `Pengiriman kemarin agak lama di ekspedisi, tapi produknya aman sampai tujuan.`,
      sentiment: 'Negatif',
      confidence: 81,
      timestamp: '1 hari lalu',
    },
  ];

  return {
    username: cleanUsername,
    category: cleanCategory,
    campaignName: cleanCampaign,
    periodKey: config.period,
    periodLabel: periodObj.label,
    influenceScore: `${formatComma(scoreNum)}/10`,
    engagementRate: `${formatComma(engagementRateNum, 2)}%`,
    estimatedReach: formatCompactId(Math.round(viewsNum * 1.38)),
    metrics: {
      followers: {
        label: 'Followers',
        value: isDefaultUser && config.period === '18-24-nov' ? '400K' : formatCompactId(followersNum),
        growth: `+${formatComma(followersGrowth)}%`,
        numericValue: followersNum,
      },
      likes: {
        label: 'Likes',
        value: isDefaultUser && config.period === '18-24-nov' ? '23K' : formatCompactId(likesNum),
        growth: `+${formatComma(likesGrowth)}%`,
        numericValue: likesNum,
      },
      komentar: {
        label: 'Komentar',
        value: isDefaultUser && config.period === '18-24-nov' ? '1,1K' : formatCompactId(commentsNum),
        growth: `+${formatComma(commentsGrowth)}%`,
        growthSubtext: 'this month',
        numericValue: commentsNum,
      },
      views: {
        label: 'Views',
        value: isDefaultUser && config.period === '18-24-nov' ? '318K' : formatCompactId(viewsNum),
        growth: `+${formatComma(viewsGrowth)}%`,
        numericValue: viewsNum,
      },
    },
    timeline,
    sentiment: [
      {
        key: 'positif',
        label: 'Positif',
        percentage: posPct,
        count: posCount,
        description: 'Komentar antusias, apresiasi produk, dan niat beli tinggi.',
        color: '#93C5FD',
      },
      {
        key: 'netral',
        label: 'Netral',
        percentage: netPct,
        count: netCount,
        description: 'Pertanyaan seputar harga, varian, atau ketersediaan stok.',
        color: '#60A5FA',
      },
      {
        key: 'negatif',
        label: 'Negatif',
        percentage: negPct,
        count: negCount,
        description: 'Keluhan minor terkait pengiriman atau ketidakcocokan individu.',
        color: '#2563EB',
      },
    ],
    fakeAudience: {
      realPercentage: realPct,
      fakePercentage: fakePct,
      realCount: formatCompactId(realCountNum),
      fakeCount: formatCompactId(fakeCountNum),
      botSignals: [
        {
          label: 'Pola Komentar Duplikat / Spam',
          detail: `${formatComma(fakePct * 0.42)}% komentar terdeteksi berulang tanpa konteks.`,
          severity: fakePct > 15 ? 'Sedang' : 'Rendah',
        },
        {
          label: 'Rasio Akun Tanpa Foto & Aktivitas',
          detail: `${formatComma(fakePct * 0.58)}% pengikut tidak memiliki interaksi organik.`,
          severity: 'Rendah',
        },
        {
          label: 'Konsistensi Pertumbuhan Harian',
          detail: 'Pertumbuhan pengikut konsisten dengan lonjakan tayangan kampanye.',
          severity: 'Rendah',
        },
      ],
    },
    recommendation,
    commentSamples,
  };
}
