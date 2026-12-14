const GITHUB_USERNAME = process.env.GITHUB_USERNAME || 'Vinay21rout';
const LEETCODE_USERNAME = process.env.LEETCODE_USERNAME || 'Vinay21rout';

const LEETCODE_QUERY = `
  query getUserProfile($username: String!) {
    matchedUser(username: $username) {
      username
      profile {
        ranking
        skillTags
      }
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
          submissions
        }
      }
      userCalendar {
        streak
        totalActiveDays
      }
    }
    recentAcSubmissionList(username: $username, limit: 10) {
      title
      titleSlug
      timestamp
    }
  }
`;

export default async function handler(
  req: { url?: string },
  res: {
    setHeader: (name: string, value: string) => void;
    status: (code: number) => { json: (body: unknown) => void };
  }
) {
  const isFresh = typeof req?.url === 'string' && req.url.includes('fresh=1');
  res.setHeader(
    'Cache-Control',
    isFresh ? 'no-store, max-age=0' : 's-maxage=30, stale-while-revalidate=60'
  );

  const [ghResult, lcResult] = await Promise.allSettled([
    (async () => {
      const headers: Record<string, string> = {
        'User-Agent': 'VinayPortfolioVercel/1.0',
        Accept: 'application/vnd.github+json',
      };
      if (process.env.GITHUB_TOKEN) {
        headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
      }
      const [uRes, rRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers, cache: 'no-store' }),
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`, {
          headers,
          cache: 'no-store',
        }),
      ]);
      if (!uRes.ok || !rRes.ok) throw new Error('GitHub API error');
      const u = (await uRes.json()) as {
        login?: string;
        name?: string;
        bio?: string;
        avatar_url?: string;
        public_repos?: number;
      };
      const repos = (await rRes.json()) as Array<Record<string, unknown>>;
      return {
        username: u.login || GITHUB_USERNAME,
        name: u.name || 'Vinay Kumar Rout',
        bio: u.bio || '',
        avatarUrl: u.avatar_url || '',
        publicReposCount: u.public_repos ?? repos.length,
        repos,
      };
    })(),
    (async () => {
      const lcRes = await fetch('https://leetcode.com/graphql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Referer: `https://leetcode.com/u/${LEETCODE_USERNAME}/`,
          'User-Agent': 'VinayPortfolioVercel/1.0',
        },
        body: JSON.stringify({
          query: LEETCODE_QUERY,
          variables: { username: LEETCODE_USERNAME },
        }),
        cache: 'no-store',
      });
      if (!lcRes.ok) throw new Error('LeetCode API error');
      const json = (await lcRes.json()) as {
        data?: {
          matchedUser?: {
            username?: string;
            profile?: { ranking?: number; skillTags?: string[] };
            submitStatsGlobal?: {
              acSubmissionNum?: Array<{ difficulty: string; count: number; submissions: number }>;
            };
            userCalendar?: { streak?: number; totalActiveDays?: number };
          };
          recentAcSubmissionList?: Array<{ title: string; titleSlug: string; timestamp: string }>;
        };
      };
      const user = json?.data?.matchedUser;
      if (!user) throw new Error('LeetCode user missing');
      const acList = user.submitStatsGlobal?.acSubmissionNum || [];
      const byDiff = Object.fromEntries(acList.map((i) => [i.difficulty, i]));
      return {
        username: user.username || LEETCODE_USERNAME,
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
        skillTags: user.profile?.skillTags || [],
        recentSolved: (json?.data?.recentAcSubmissionList || []).slice(0, 8).map((r) => ({
          title: r.title,
          slug: r.titleSlug,
          difficulty: 'Accepted',
          topic: r.timestamp
            ? `Solved ${new Date(Number(r.timestamp) * 1000).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              })}`
            : 'Accepted',
        })),
      };
    })(),
  ]);

  res.status(200).json({
    syncedAt: new Date().toISOString(),
    sources: {
      github: ghResult.status === 'fulfilled' ? 'live' : 'unavailable',
      leetcode: lcResult.status === 'fulfilled' ? 'live' : 'unavailable',
      linkedin: 'curated-json',
    },
    github: ghResult.status === 'fulfilled' ? ghResult.value : null,
    leetcode: lcResult.status === 'fulfilled' ? lcResult.value : null,
  });
}
