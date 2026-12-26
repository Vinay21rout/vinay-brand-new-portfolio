import { collectLiveSnapshot } from '../scripts/sync-profiles.mjs';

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

  try {
    const payload = await collectLiveSnapshot();
    res.status(200).json(payload);
  } catch (err) {
    res.status(200).json({
      syncedAt: new Date().toISOString(),
      sources: { github: 'snapshot', leetcode: 'snapshot', linkedin: 'curated-json' },
      error: String(err),
      github: null,
      leetcode: null,
    });
  }
}
