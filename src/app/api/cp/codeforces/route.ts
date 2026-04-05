import { NextResponse } from 'next/server';

const CF_HANDLE = 'sohammargaj55555';
const CF_API = 'https://codeforces.com/api';

const RATING_COLORS: Record<string, string> = {
  '800': '#808080',
  '900': '#808080',
  '1000': '#408040',
  '1100': '#408040',
  '1200': '#00C0C0',
  '1300': '#00C0C0',
  '1400': '#0000FF',
  '1500': '#0000FF',
  '1600': '#AA00AA',
  '1700': '#AA00AA',
  '1800': '#FF8C00',
  '1900': '#FF8C00',
  '2000': '#FF8C00',
  '2100': '#FF0000',
  '2200': '#FF0000',
  '2300': '#FF0000',
  '2400': '#FF0000',
  '2500': '#FF0000',
  '3000': '#AA0000',
  '3500': '#AA0000',
};

function getRatingBucket(rating: number): string {
  if (rating < 800) return '< 800';
  if (rating < 1000) return '800-999';
  if (rating < 1200) return '1000-1199';
  if (rating < 1400) return '1200-1399';
  if (rating < 1600) return '1400-1599';
  if (rating < 1800) return '1600-1799';
  if (rating < 2000) return '1800-1999';
  if (rating < 2200) return '2000-2199';
  if (rating < 2400) return '2200-2399';
  if (rating < 2800) return '2400-2799';
  return '2800+';
}

function getBucketColor(bucket: string): string {
  const colorMap: Record<string, string> = {
    '< 800': '#808080',
    '800-999': '#808080',
    '1000-1199': '#408040',
    '1200-1399': '#00C0C0',
    '1400-1599': '#0000FF',
    '1600-1799': '#AA00AA',
    '1800-1999': '#FF8C00',
    '2000-2199': '#FF8C00',
    '2200-2399': '#FF0000',
    '2400-2799': '#FF0000',
    '2800+': '#AA0000',
  };
  return colorMap[bucket] || '#808080';
}

export async function GET() {
  try {
    const [userInfoRes, ratingRes, statusRes] = await Promise.all([
      fetch(`${CF_API}/user.info?handles=${CF_HANDLE}`),
      fetch(`${CF_API}/user.rating?handle=${CF_HANDLE}`),
      fetch(`${CF_API}/user.status?handle=${CF_HANDLE}`),
    ]);

    const [userInfoData, ratingData, statusData] = await Promise.all([
      userInfoRes.json(),
      ratingRes.json(),
      statusRes.json(),
    ]);

    // Profile
    const user = userInfoData.result?.[0] || {};
    const profile = {
      handle: user.handle || CF_HANDLE,
      rating: user.rating || 0,
      maxRating: user.maxRating || 0,
      rank: user.rank || 'unrated',
      problemsSolved: 0,
      profileUrl: `https://codeforces.com/profile/${CF_HANDLE}`,
    };

    // Rating history
    const ratingHistory = (ratingData.result || []).map((entry: { ratingUpdateTimeSeconds: number; newRating: number; contestName: string }) => ({
      date: entry.ratingUpdateTimeSeconds * 1000,
      rating: entry.newRating,
      contestName: entry.contestName,
    }));

    // Process submissions
    const submissions = statusData.result || [];
    const solvedSet = new Set<string>();
    const heatmap: Record<string, number> = {};
    const ratingBuckets: Record<string, number> = {};
    const topicMap: Record<string, number> = {};

    for (const sub of submissions) {
      if (sub.verdict === 'OK') {
        const problemKey = `${sub.problem.contestId}-${sub.problem.index}`;
        if (!solvedSet.has(problemKey)) {
          solvedSet.add(problemKey);

          // Rating distribution
          if (sub.problem.rating) {
            const bucket = getRatingBucket(sub.problem.rating);
            ratingBuckets[bucket] = (ratingBuckets[bucket] || 0) + 1;
          }

          // Topic distribution
          if (sub.problem.tags) {
            for (const tag of sub.problem.tags) {
              topicMap[tag] = (topicMap[tag] || 0) + 1;
            }
          }
        }

        // Heatmap (all accepted submissions, not just unique)
        const date = new Date(sub.creationTimeSeconds * 1000);
        const dateKey = date.toISOString().split('T')[0];
        heatmap[dateKey] = (heatmap[dateKey] || 0) + 1;
      }
    }

    profile.problemsSolved = solvedSet.size;

    // Difficulty distribution ordered
    const bucketOrder = [
      '< 800', '800-999', '1000-1199', '1200-1399', '1400-1599',
      '1600-1799', '1800-1999', '2000-2199', '2200-2399', '2400-2799', '2800+',
    ];
    const difficultyDistribution = bucketOrder
      .filter(b => ratingBuckets[b])
      .map(b => ({
        label: b,
        count: ratingBuckets[b],
        color: getBucketColor(b),
      }));

    // Topic distribution sorted by count
    const topicDistribution = Object.entries(topicMap)
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count);

    return NextResponse.json({
      profile,
      ratingHistory,
      difficultyDistribution,
      topicDistribution,
      heatmap,
    }, {
      headers: {
        'Cache-Control': 's-maxage=3600, stale-while-revalidate=86400',
      },
    });
  } catch (error) {
    console.error('Codeforces API error:', error);
    return NextResponse.json({ error: 'Failed to fetch Codeforces data' }, { status: 500 });
  }
}
