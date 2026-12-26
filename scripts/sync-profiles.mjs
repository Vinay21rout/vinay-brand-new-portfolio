import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  analyzeCompanyProgress,
  buildCalendarAnalytics,
  buildTopicBreakdown,
  extractSlugsFromNeetcodeTree,
} from './company-analyzer.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const OUTPUT_PATH = path.join(ROOT_DIR, 'public', 'data', 'live-profile.json');

const GITHUB_USERNAME = process.env.GITHUB_USERNAME || 'Vinay21rout';
const LEETCODE_USERNAME = process.env.LEETCODE_USERNAME || 'Vinay21rout';

const LEETCODE_QUERY = `
  query getUserProfile($username: String!) {
    matchedUser(username: $username) {
      username
      profile {
        realName
        userAvatar
        ranking
        aboutMe
        school
        skillTags
      }
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
          submissions
        }
      }
      tagProblemCounts {
        advanced { tagName problemsSolved }
        intermediate { tagName problemsSolved }
        fundamental { tagName problemsSolved }
      }
      userCalendar {
        streak
        totalActiveDays
        submissionCalendar
      }
    }
    recentAcSubmissionList(username: $username, limit: 50) {
      title
      titleSlug
      timestamp
    }
  }
`;

function githubHeaders() {
  const headers = {
    'User-Agent': 'VinayPortfolioSync/1.0',
    Accept: 'application/vnd.github+json',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

export async function fetchGitHubLive(username = GITHUB_USERNAME) {
  const headers = githubHeaders();
  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${username}`, { headers, cache: 'no-store' }),
    fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, {
      headers,
      cache: 'no-store',
    }),
  ]);

  if (!userRes.ok || !reposRes.ok) {
    throw new Error(`GitHub API error: ${userRes.status}/${reposRes.status}`);
  }

  const user = await userRes.json();
  const repos = await reposRes.json();

  return {
    username: user.login || username,
    name: user.name || 'Vinay Kumar Rout',
    bio: user.bio || '',
    avatarUrl: user.avatar_url || 'https://avatars.githubusercontent.com/u/158459792?v=4',
    publicReposCount: user.public_repos ?? repos.length,
    followers: user.followers ?? 0,
    following: user.following ?? 0,
    repos: Array.isArray(repos)
      ? repos.map((r) => ({
          id: r.id,
          name: r.name,
          description: r.description,
          html_url: r.html_url,
          homepage: r.homepage,
          language: r.language,
          stargazers_count: r.stargazers_count,
          forks_count: r.forks_count,
          updated_at: r.updated_at,
          fork: r.fork,
        }))
      : [],
  };
}

export async function fetchNeetcodeSlugs(username = GITHUB_USERNAME) {
  const headers = githubHeaders();
  const res = await fetch(
    `https://api.github.com/repos/${username}/neetcode-submissions/git/trees/main?recursive=1`,
    { headers, cache: 'no-store' }
  );
  if (!res.ok) return [];
  const json = await res.json();
  return extractSlugsFromNeetcodeTree(json?.tree || []);
}

export async function fetchLeetCodeLive(
  username = LEETCODE_USERNAME,
  previousKnownSlugs = [],
  neetcodeSlugs = []
) {
  const res = await fetch('https://leetcode.com/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Referer: `https://leetcode.com/u/${username}/`,
      'User-Agent': 'VinayPortfolioSync/1.0',
    },
    body: JSON.stringify({
      query: LEETCODE_QUERY,
      variables: { username },
    }),
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error(`LeetCode GraphQL error: ${res.status}`);
  }

  const json = await res.json();
  const user = json?.data?.matchedUser;
  if (!user) {
    throw new Error('LeetCode user not found in response');
  }

  const acList = user.submitStatsGlobal?.acSubmissionNum || [];
  const byDiff = Object.fromEntries(acList.map((item) => [item.difficulty, item]));
  const recentRaw = json?.data?.recentAcSubmissionList || [];

  const combinedSlugs = Array.from(
    new Set([
      ...previousKnownSlugs.map((s) => String(s).toLowerCase()),
      ...neetcodeSlugs.map((s) => String(s).toLowerCase()),
      ...recentRaw.map((r) => String(r.titleSlug || '').toLowerCase()).filter(Boolean),
    ])
  ).sort();

  const topicBreakdown = buildTopicBreakdown(user.tagProblemCounts);
  const calendarAnalytics = buildCalendarAnalytics(user.userCalendar?.submissionCalendar);
  const companyAnalysis = await analyzeCompanyProgress({
    solvedSlugs: combinedSlugs,
    tagProblemCounts: user.tagProblemCounts,
  });

  return {
    username: user.username || username,
    ranking: user.profile?.ranking ?? 0,
    streak: user.userCalendar?.streak ?? 0,
    totalActiveDays: user.userCalendar?.totalActiveDays ?? 0,
    totalSolved: byDiff.All?.count ?? 0,
    totalSubmissions: byDiff.All?.submissions ?? 0,
    easy: {
      solved: byDiff.Easy?.count ?? 0,
      submissions: byDiff.Easy?.submissions ?? 0,
      totalPool: 870,
    },
    medium: {
      solved: byDiff.Medium?.count ?? 0,
      submissions: byDiff.Medium?.submissions ?? 0,
      totalPool: 1820,
    },
    hard: {
      solved: byDiff.Hard?.count ?? 0,
      submissions: byDiff.Hard?.submissions ?? 0,
      totalPool: 810,
    },
    skillTags: Array.isArray(user.profile?.skillTags) ? user.profile.skillTags : [],
    knownSolvedSlugs: combinedSlugs,
    topicBreakdown,
    calendarAnalytics,
    companyAnalysis,
    recentSolved: recentRaw.slice(0, 8).map((item) => ({
      title: item.title,
      slug: item.titleSlug,
      difficulty: 'Accepted',
      topic: item.timestamp
        ? `Solved ${new Date(Number(item.timestamp) * 1000).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
          })}`
        : 'Accepted',
    })),
  };
}

export async function collectLiveSnapshot(existingSnapshot = null) {
  let baseline = existingSnapshot;
  if (!baseline) {
    try {
      baseline = JSON.parse(await readFile(OUTPUT_PATH, 'utf8'));
    } catch {
      baseline = null;
    }
  }

  const prevSlugs = baseline?.leetcode?.knownSolvedSlugs || [];
  const neetcodeSlugs = await fetchNeetcodeSlugs().catch(() => []);

  const [githubResult, leetcodeResult] = await Promise.allSettled([
    fetchGitHubLive(),
    fetchLeetCodeLive(LEETCODE_USERNAME, prevSlugs, neetcodeSlugs),
  ]);

  const github =
    githubResult.status === 'fulfilled' ? githubResult.value : baseline?.github ?? null;
  const leetcode =
    leetcodeResult.status === 'fulfilled' ? leetcodeResult.value : baseline?.leetcode ?? null;

  return {
    syncedAt: new Date().toISOString(),
    sources: {
      github: githubResult.status === 'fulfilled' ? 'live' : 'snapshot',
      leetcode: leetcodeResult.status === 'fulfilled' ? 'live' : 'snapshot',
      linkedin: 'curated-json',
    },
    github,
    leetcode,
  };
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  let existing = null;
  try {
    existing = JSON.parse(await readFile(OUTPUT_PATH, 'utf8'));
  } catch {
    existing = null;
  }

  const next = await collectLiveSnapshot(existing);
  await mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await writeFile(OUTPUT_PATH, `${JSON.stringify(next, null, 2)}\n`, 'utf8');

  console.log(
    `[sync-profiles] syncedAt=${next.syncedAt} github=${next.sources.github} (${next.github?.publicReposCount ?? 0} repos) leetcode=${next.sources.leetcode} (${next.leetcode?.totalSolved ?? 0} solved, topCompany=${next.leetcode?.companyAnalysis?.topCompany?.company ?? 'n/a'} [${next.leetcode?.companyAnalysis?.topCompany?.matchedCount ?? 0} matched])`
  );
}
