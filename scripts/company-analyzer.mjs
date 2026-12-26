import { readFile } from 'node:fs/promises';

const NEETCODE_TO_LEETCODE_SLUG = {
  'concatenation-of-array': 'concatenation-of-array',
  'duplicate-integer': 'contains-duplicate',
  'intersection-of-two-linked-lists': 'intersection-of-two-linked-lists',
  'is-anagram': 'valid-anagram',
  'is-palindrome': 'valid-palindrome',
  'linked-list-cycle-detection': 'linked-list-cycle',
  'merge-sorted-array': 'merge-sorted-array',
  'merge-strings-alternately': 'merge-strings-alternately',
  'merge-two-sorted-linked-lists': 'merge-two-sorted-lists',
  'middle-of-the-linked-list': 'middle-of-the-linked-list',
  'remove-duplicates-from-sorted-list': 'remove-duplicates-from-sorted-list',
  'remove-linked-list-elements': 'remove-linked-list-elements',
  'remove-node-from-end-of-linked-list': 'remove-nth-node-from-end-of-list',
  'reverse-a-linked-list': 'reverse-linked-list',
  'sum-of-two-integers': 'sum-of-two-integers',
  'two-integer-sum': 'two-sum',
  'two-integer-sum-ii': 'two-sum-ii-input-array-is-sorted',
  'validate-parentheses': 'valid-parentheses',
};

let cachedCompanyIndex = null;

export async function loadCompanyIndex() {
  if (cachedCompanyIndex) return cachedCompanyIndex;
  const raw = await readFile(new URL('./company-problems-index.json', import.meta.url), 'utf8');
  cachedCompanyIndex = JSON.parse(raw);
  return cachedCompanyIndex;
}

export function extractSlugsFromNeetcodeTree(treeItems = []) {
  const slugs = new Set();
  for (const item of treeItems) {
    if (!item || item.type !== 'blob' || typeof item.path !== 'string') continue;
    if (!item.path.startsWith('Data Structures & Algorithms/')) continue;
    const parts = item.path.split('/');
    if (parts.length < 3) continue;
    const folder = parts[1].toLowerCase();
    const mapped = NEETCODE_TO_LEETCODE_SLUG[folder] || folder;
    slugs.add(mapped);
  }
  return Array.from(slugs);
}

export function buildTopicBreakdown(tagProblemCounts) {
  if (!tagProblemCounts) return [];
  const merged = new Map();
  const tiers = ['fundamental', 'intermediate', 'advanced'];
  for (const tier of tiers) {
    const list = Array.isArray(tagProblemCounts[tier]) ? tagProblemCounts[tier] : [];
    for (const item of list) {
      if (!item?.tagName) continue;
      const prev = merged.get(item.tagName);
      if (!prev || item.problemsSolved > prev.count) {
        merged.set(item.tagName, {
          tag: item.tagName,
          count: item.problemsSolved || 0,
          tier,
        });
      }
    }
  }
  return Array.from(merged.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 12);
}

export function buildCalendarAnalytics(submissionCalendarRaw) {
  let parsed = {};
  try {
    parsed =
      typeof submissionCalendarRaw === 'string'
        ? JSON.parse(submissionCalendarRaw)
        : submissionCalendarRaw || {};
  } catch {
    parsed = {};
  }

  const dayCounts = new Map();
  let maxTimestamp = 0;
  for (const [tsStr, count] of Object.entries(parsed)) {
    const ts = Number(tsStr);
    if (!Number.isFinite(ts)) continue;
    if (ts > maxTimestamp) maxTimestamp = ts;
    const dayKey = new Date(ts * 1000).toISOString().slice(0, 10);
    dayCounts.set(dayKey, (dayCounts.get(dayKey) || 0) + Number(count || 0));
  }

  // Anchor heatmap end to the latest active day or current date (16 weeks = 112 days)
  const nowSec = Math.floor(Date.now() / 1000);
  const anchorSec = Math.max(maxTimestamp, nowSec);
  const endDate = new Date(anchorSec * 1000);
  endDate.setUTCHours(0, 0, 0, 0);

  const days = [];
  for (let i = 111; i >= 0; i--) {
    const d = new Date(endDate);
    d.setUTCDate(endDate.getUTCDate() - i);
    const key = d.toISOString().slice(0, 10);
    days.push({
      date: key,
      count: dayCounts.get(key) || 0,
    });
  }

  // Group into 8 bi-weekly/weekly buckets (last 8 weeks = 56 days)
  const weeklyVelocity = [];
  const last56 = days.slice(-56);
  for (let w = 0; w < 8; w++) {
    const slice = last56.slice(w * 7, w * 7 + 7);
    const sum = slice.reduce((acc, d) => acc + d.count, 0);
    const label = slice[0]?.date ? slice[0].date.slice(5) : `W${w + 1}`;
    weeklyVelocity.push({ label, submissions: sum });
  }

  return {
    days,
    weeklyVelocity,
    totalCalendarSubmissions: Array.from(dayCounts.values()).reduce((a, b) => a + b, 0),
  };
}

export async function analyzeCompanyProgress({ solvedSlugs, tagProblemCounts }) {
  const index = await loadCompanyIndex();
  const solvedSet = new Set((solvedSlugs || []).map((s) => String(s).toLowerCase()));

  const userTopicMap = new Map();
  for (const tier of ['fundamental', 'intermediate', 'advanced']) {
    for (const item of tagProblemCounts?.[tier] || []) {
      userTopicMap.set(item.tagName, item.problemsSolved || 0);
    }
  }

  const rankings = [];

  for (const comp of index.companies || []) {
    const matchedProblems = [];
    const nextTargets = [];
    let weightedMatchScore = 0;

    for (const p of comp.problems || []) {
      if (solvedSet.has(p.s)) {
        matchedProblems.push({
          title: p.t,
          slug: p.s,
          difficulty: p.d,
          frequency: p.f,
          topics: p.tp,
        });
        weightedMatchScore += 1 + (p.f || 0) / 100;
      } else if (nextTargets.length < 5) {
        nextTargets.push({
          title: p.t,
          slug: p.s,
          difficulty: p.d,
          frequency: p.f,
          topics: p.tp,
        });
      }
    }

    // Topic Readiness %: compare Vinay's solved counts in the company's top 6 topics
    let topicHits = 0;
    let topicMax = 0;
    for (const t of comp.topTopics || []) {
      const userSolved = userTopicMap.get(t.name) || 0;
      topicHits += Math.min(userSolved, 20);
      topicMax += 20;
    }
    const topicReadinessPct = topicMax > 0 ? Math.round((topicHits / topicMax) * 100) : 0;

    const poolSize = Math.min(comp.totalProblems || 1, 220);
    const coveragePct = Math.round((matchedProblems.length / poolSize) * 1000) / 10;

    rankings.push({
      company: comp.company,
      matchedCount: matchedProblems.length,
      totalProblems: comp.totalProblems,
      coveragePct,
      topicReadinessPct,
      weightedScore: Math.round((weightedMatchScore * 10 + topicReadinessPct * 0.25) * 10) / 10,
      topTopics: (comp.topTopics || []).map((t) => t.name),
      matchedProblems: matchedProblems.slice(0, 12),
      nextTargets,
    });
  }

  rankings.sort((a, b) => {
    if (b.matchedCount !== a.matchedCount) return b.matchedCount - a.matchedCount;
    if (b.weightedScore !== a.weightedScore) return b.weightedScore - a.weightedScore;
    return b.topicReadinessPct - a.topicReadinessPct;
  });

  return {
    sourceRepo: index.sourceRepo,
    companiesAnalyzed: rankings.length,
    trackedSolvedCount: solvedSet.size,
    topCompany: rankings[0] || null,
    companies: rankings.slice(0, 14),
  };
}
