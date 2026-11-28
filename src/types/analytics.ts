export type PageId = 'analitik' | 'laporan' | 'monitoring';

export type PeriodKey = '18-24-nov' | 'this-month' | 'last-7-days' | 'last-3-months';

export interface CampaignInput {
  username: string;
  category: string;
  campaignName: string;
  period: PeriodKey;
}

export interface MetricStat {
  label: string;
  value: string;
  growth: string;
  growthSubtext?: string;
  numericValue: number;
}

export interface TimelinePoint {
  label: string;
  followers: number;
  likes: number;
  komentar: number;
  views: number;
}

export interface SentimentCategory {
  key: 'positif' | 'netral' | 'negatif';
  label: string;
  percentage: number;
  count: number;
  description: string;
  color: string;
}

export interface FakeAudienceStats {
  realPercentage: number;
  fakePercentage: number;
  realCount: string;
  fakeCount: string;
  botSignals: {
    label: string;
    detail: string;
    severity: 'Rendah' | 'Sedang' | 'Tinggi';
  }[];
}

export interface CommentSample {
  id: string;
  author: string;
  text: string;
  sentiment: 'Positif' | 'Netral' | 'Negatif';
  confidence: number;
  timestamp: string;
}

export interface InfluencerAnalyticsData {
  username: string;
  category: string;
  campaignName: string;
  periodKey: PeriodKey;
  periodLabel: string;
  influenceScore: string;
  engagementRate: string;
  estimatedReach: string;
  metrics: {
    followers: MetricStat;
    likes: MetricStat;
    komentar: MetricStat;
    views: MetricStat;
  };
  timeline: TimelinePoint[];
  sentiment: SentimentCategory[];
  fakeAudience: FakeAudienceStats;
  recommendation: string;
  commentSamples: CommentSample[];
}
