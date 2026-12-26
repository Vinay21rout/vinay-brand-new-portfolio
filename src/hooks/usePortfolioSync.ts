import { useCallback, useEffect, useState } from 'react';
import {
  ACHIEVEMENTS,
  EXPERIENCES,
  ExperienceItem,
  LEETCODE_SNAPSHOT,
  LeetCodeRecent,
  PROFILE,
} from '../data/profileData';

export interface GitHubRepoItem {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

export interface TopicStat {
  tag: string;
  count: number;
  tier: 'fundamental' | 'intermediate' | 'advanced';
}

export interface CalendarDay {
  date: string;
  count: number;
}

export interface WeeklyVelocityPoint {
  label: string;
  submissions: number;
}

export interface CompanyProblemRef {
  title: string;
  slug: string;
  difficulty: string;
  frequency: number;
  topics: string[];
}

export interface CompanyProgressItem {
  company: string;
  matchedCount: number;
  totalProblems: number;
  coveragePct: number;
  topicReadinessPct: number;
  weightedScore: number;
  topTopics: string[];
  matchedProblems: CompanyProblemRef[];
  nextTargets: CompanyProblemRef[];
}

export interface CompanyAnalysis {
  sourceRepo: string;
  companiesAnalyzed: number;
  trackedSolvedCount: number;
  topCompany: CompanyProgressItem | null;
  companies: CompanyProgressItem[];
}

export interface LeetCodeState {
  username: string;
  ranking: number;
  streak: number;
  totalActiveDays: number;
  totalSolved: number;
  totalSubmissions: number;
  easy: { solved: number; submissions: number; totalPool: number };
  medium: { solved: number; submissions: number; totalPool: number };
  hard: { solved: number; submissions: number; totalPool: number };
  skillTags: string[];
  knownSolvedSlugs?: string[];
  topicBreakdown?: TopicStat[];
  calendarAnalytics?: {
    days: CalendarDay[];
    weeklyVelocity: WeeklyVelocityPoint[];
    totalCalendarSubmissions: number;
  };
  companyAnalysis?: CompanyAnalysis;
  recentSolved: LeetCodeRecent[];
}

export interface LinkedInProfileState {
  updatedAt: string;
  headline: string;
  university: string;
  degree: string;
  gradYear: string;
  cgpa: string;
  classXii: string;
  openTo: string[];
  experiences: ExperienceItem[];
  achievements: Array<{ code: string; title: string; detail: string }>;
}

export interface PortfolioSyncState {
  publicReposCount: number;
  avatarUrl: string;
  repos: GitHubRepoItem[];
  leetcode: LeetCodeState;
  linkedin: LinkedInProfileState;
  sources: {
    github: 'syncing' | 'live' | 'snapshot';
    leetcode: 'syncing' | 'live' | 'snapshot';
    linkedin: 'curated-json';
  };
  syncedAt: string;
  isRefreshing: boolean;
  refreshNow: (forceFresh?: boolean) => Promise<void>;
}

const DEFAULT_LINKEDIN: LinkedInProfileState = {
  updatedAt: '2026-12-14',
  headline: 'GenAI Developer · Agentic AI Engineer · AI/ML Engineer',
  university: PROFILE.university,
  degree: PROFILE.degree,
  gradYear: PROFILE.gradYear,
  cgpa: PROFILE.cgpa,
  classXii: PROFILE.classXii,
  openTo: PROFILE.openTo,
  experiences: EXPERIENCES,
  achievements: ACHIEVEMENTS,
};

export function usePortfolioSync(username = 'Vinay21rout'): PortfolioSyncState {
  const [publicReposCount, setPublicReposCount] = useState(31);
  const [avatarUrl, setAvatarUrl] = useState(PROFILE.avatarUrl);
  const [repos, setRepos] = useState<GitHubRepoItem[]>([]);
  const [leetcode, setLeetcode] = useState<LeetCodeState>(LEETCODE_SNAPSHOT);
  const [linkedin, setLinkedin] = useState<LinkedInProfileState>(DEFAULT_LINKEDIN);
  const [sources, setSources] = useState<PortfolioSyncState['sources']>({
    github: 'syncing',
    leetcode: 'syncing',
    linkedin: 'curated-json',
  });
  const [syncedAt, setSyncedAt] = useState<string>(new Date().toISOString());
  const [isRefreshing, setIsRefreshing] = useState(false);

  const runSync = useCallback(async (forceFresh = false) => {
    setIsRefreshing(true);

    // 1. Always load LinkedIn curated JSON + GitHub Action live-profile.json baseline
    const [liRes, staticSnapRes] = await Promise.allSettled([
      fetch('/data/linkedin-profile.json', { cache: 'no-store' }),
      fetch('/data/live-profile.json', { cache: 'no-store' }),
    ]);

    if (liRes.status === 'fulfilled' && liRes.value.ok) {
      try {
        const liJson = (await liRes.value.json()) as Partial<LinkedInProfileState>;
        setLinkedin((prev) => ({
          ...prev,
          ...liJson,
          experiences: Array.isArray(liJson.experiences) ? liJson.experiences : prev.experiences,
          achievements: Array.isArray(liJson.achievements) ? liJson.achievements : prev.achievements,
        }));
      } catch {
        // Keep baseline LinkedIn data
      }
    }

    if (staticSnapRes.status === 'fulfilled' && staticSnapRes.value.ok) {
      try {
        const snap = (await staticSnapRes.value.json()) as {
          syncedAt?: string;
          github?: { publicReposCount?: number; avatarUrl?: string; repos?: GitHubRepoItem[] };
          leetcode?: LeetCodeState;
        };
        if (snap.github?.repos?.length) {
          setRepos(snap.github.repos);
          if (snap.github.publicReposCount) setPublicReposCount(snap.github.publicReposCount);
          if (snap.github.avatarUrl) setAvatarUrl(snap.github.avatarUrl);
        }
        if (snap.leetcode) {
          setLeetcode(snap.leetcode);
        }
        if (snap.syncedAt) setSyncedAt(snap.syncedAt);
      } catch {
        // Keep baseline snapshot
      }
    }

    // 2. Attempt real-time /api/sync (works in Vite dev & Vercel Serverless)
    try {
      const syncUrl = forceFresh
        ? `/api/sync?fresh=1&t=${Date.now()}`
        : `/api/sync?t=${Math.floor(Date.now() / 60000)}`;
      const apiRes = await fetch(syncUrl, { cache: 'no-store' });
      if (!apiRes.ok) throw new Error('No /api/sync endpoint');
      const live = (await apiRes.json()) as {
        syncedAt?: string;
        sources?: { github?: string; leetcode?: string };
        github?: {
          publicReposCount?: number;
          avatarUrl?: string;
          repos?: GitHubRepoItem[];
        } | null;
        leetcode?: LeetCodeState | null;
      };

      const ghOk = Boolean(live.github && live.sources?.github === 'live');
      const lcOk = Boolean(live.leetcode && live.sources?.leetcode === 'live');

      if (live.github) {
        if (typeof live.github.publicReposCount === 'number') {
          setPublicReposCount(live.github.publicReposCount);
        }
        if (live.github.avatarUrl) setAvatarUrl(live.github.avatarUrl);
        if (Array.isArray(live.github.repos) && live.github.repos.length > 0) {
          setRepos(live.github.repos);
        }
      }
      if (live.leetcode) {
        setLeetcode(live.leetcode);
      }
      if (live.syncedAt) setSyncedAt(live.syncedAt);

      setSources({
        github: ghOk ? 'live' : 'snapshot',
        leetcode: lcOk ? 'live' : 'snapshot',
        linkedin: 'curated-json',
      });
      setIsRefreshing(false);
      return;
    } catch {
      // Static host fallback (GitHub Pages / Netlify): fetch GitHub directly from browser
      try {
        const [uRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`),
        ]);
        if (uRes.ok && rRes.ok) {
          const u = (await uRes.json()) as { public_repos?: number; avatar_url?: string };
          const r = (await rRes.json()) as GitHubRepoItem[];
          if (typeof u.public_repos === 'number') setPublicReposCount(u.public_repos);
          if (u.avatar_url) setAvatarUrl(u.avatar_url);
          if (Array.isArray(r) && r.length > 0) setRepos(r);
          setSources({
            github: 'live',
            leetcode: 'snapshot',
            linkedin: 'curated-json',
          });
          setSyncedAt(new Date().toISOString());
          setIsRefreshing(false);
          return;
        }
      } catch {
        // Offline or rate-limited
      }
    }

    setSources({
      github: 'snapshot',
      leetcode: 'snapshot',
      linkedin: 'curated-json',
    });
    setIsRefreshing(false);
  }, [username]);

  useEffect(() => {
    void runSync();
  }, [runSync]);

  return {
    publicReposCount,
    avatarUrl,
    repos,
    leetcode,
    linkedin,
    sources,
    syncedAt,
    isRefreshing,
    refreshNow: runSync,
  };
}
