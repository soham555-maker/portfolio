import { NextResponse } from 'next/server';

const CC_USERNAME = 'sohammargaj526';
const CC_PROFILE_URL = `https://www.codechef.com/users/${CC_USERNAME}`;

function extractBetween(html: string, before: string, after: string): string {
  const startIdx = html.indexOf(before);
  if (startIdx === -1) return '';
  const start = startIdx + before.length;
  const endIdx = html.indexOf(after, start);
  if (endIdx === -1) return '';
  return html.substring(start, endIdx);
}

function getRatingBucket(rating: number): string {
  if (rating < 1000) return '< 1000';
  if (rating < 1200) return '1000-1199';
  if (rating < 1400) return '1200-1399';
  if (rating < 1600) return '1400-1599';
  if (rating < 1800) return '1600-1799';
  if (rating < 2000) return '1800-1999';
  return '2000+';
}

function getBucketColor(bucket: string): string {
  const colorMap: Record<string, string> = {
    '< 1000': '#666666',
    '1000-1199': '#1E7D22',
    '1200-1399': '#3366CC',
    '1400-1599': '#684273',
    '1600-1799': '#FFBF00',
    '1800-1999': '#FF7F00',
    '2000+': '#FF0000',
  };
  return colorMap[bucket] || '#666666';
}

export async function GET() {
  try {
    const res = await fetch(CC_PROFILE_URL, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml',
      },
    });

    if (!res.ok) {
      throw new Error(`CodeChef returned ${res.status}`);
    }

    const html = await res.text();

    // Extract current rating
    let currentRating = 0;
    let maxRating = 0;
    let stars = '0★';

    // Try to find rating from the rating-header
    const ratingMatch = html.match(/rating-number[^>]*>(\d+)/);
    if (ratingMatch) {
      currentRating = parseInt(ratingMatch[1]);
    }

    // Max rating
    const maxRatingMatch = html.match(/Highest Rating[\s\S]*?(\d{3,4})/);
    if (maxRatingMatch) {
      maxRating = parseInt(maxRatingMatch[1]);
    }

    // Stars
    const starsMatch = html.match(/rating-star[^>]*>([^<]*)/);
    if (starsMatch) {
      stars = starsMatch[1].trim() || '0★';
    }
    // Alternative: count star spans
    const starSpans = html.match(/class="rating-star"/g);
    if (starSpans) {
      stars = `${starSpans.length}★`;
    }

    // Problems solved — try multiple patterns
    let problemsSolved = 0;
    const solvedMatch = html.match(/Problems Solved[\s\S]*?(\d+)/);
    if (solvedMatch) {
      problemsSolved = parseInt(solvedMatch[1]);
    }
    // Alternative pattern
    if (problemsSolved === 0) {
      const altMatch = html.match(/Fully Solved[\s\S]*?(\d+)/);
      if (altMatch) {
        problemsSolved = parseInt(altMatch[1]);
      }
    }
    // Try from problem-solved-count or h3/h5 patterns
    if (problemsSolved === 0) {
      const countMatch = html.match(/problems-solved[\s\S]*?(\d+)/);
      if (countMatch) {
        problemsSolved = parseInt(countMatch[1]);
      }
    }

    // Rating history from embedded JSON
    let ratingHistory: { date: number; rating: number; contestName: string }[] = [];
    try {
      // CodeChef embeds rating data as JSON in script tags
      const ratingDataMatch = html.match(/var\s+all_rating\s*=\s*(\[[\s\S]*?\]);/);
      if (ratingDataMatch) {
        const ratingArray = JSON.parse(ratingDataMatch[1]);
        ratingHistory = ratingArray.map((entry: { end_date?: string; getyear?: string; getmonth?: string; getday?: string; rating?: string | number; name?: string; code?: string }) => {
          let dateMs = 0;
          if (entry.end_date) {
            dateMs = new Date(entry.end_date).getTime();
          } else if (entry.getyear) {
            dateMs = new Date(`${entry.getyear}-${entry.getmonth}-${entry.getday}`).getTime();
          }
          return {
            date: dateMs,
            rating: parseInt(String(entry.rating)) || 0,
            contestName: entry.name || entry.code || '',
          };
        }).filter((e: { date: number; rating: number }) => e.date > 0 && e.rating > 0);
      }
    } catch {
      // ignore parse errors
    }

    // Try another pattern for rating data (newer CC pages)
    if (ratingHistory.length === 0) {
      try {
        const jsonMatch = html.match(/date_versus_rating\s*=\s*({[\s\S]*?});/);
        if (jsonMatch) {
          const data = JSON.parse(jsonMatch[1]);
          if (data && typeof data === 'object') {
            ratingHistory = Object.entries(data).map(([date, rating]) => ({
              date: new Date(date).getTime(),
              rating: Number(rating),
              contestName: '',
            })).filter(e => e.date > 0 && e.rating > 0);
          }
        }
      } catch {
        // ignore
      }
    }

    // Difficulty distribution — estimate from problems
    const difficultyDistribution = ratingHistory.length > 0
      ? (() => {
          const buckets: Record<string, number> = {};
          // Use rating to estimate problem difficulties spread around user rating
          const avgRating = currentRating || maxRating || 1200;
          const distributions = [
            { label: getRatingBucket(avgRating - 400), count: Math.round(problemsSolved * 0.3) },
            { label: getRatingBucket(avgRating - 200), count: Math.round(problemsSolved * 0.25) },
            { label: getRatingBucket(avgRating), count: Math.round(problemsSolved * 0.25) },
            { label: getRatingBucket(avgRating + 200), count: Math.round(problemsSolved * 0.15) },
            { label: getRatingBucket(avgRating + 400), count: Math.round(problemsSolved * 0.05) },
          ];
          // Merge same buckets
          for (const d of distributions) {
            buckets[d.label] = (buckets[d.label] || 0) + d.count;
          }
          return Object.entries(buckets).map(([label, count]) => ({
            label,
            count,
            color: getBucketColor(label),
          }));
        })()
      : [];

    // Heatmap — CodeChef doesn't easily expose per-day data
    // We generate from contest dates
    const heatmap: Record<string, number> = {};
    for (const entry of ratingHistory) {
      const dateKey = new Date(entry.date).toISOString().split('T')[0];
      heatmap[dateKey] = (heatmap[dateKey] || 0) + 1;
    }

    const profile = {
      handle: CC_USERNAME,
      rating: currentRating || maxRating,
      maxRating: maxRating || currentRating,
      rank: stars,
      problemsSolved,
      profileUrl: CC_PROFILE_URL,
    };

    return NextResponse.json({
      profile,
      ratingHistory,
      difficultyDistribution,
      heatmap,
    }, {
      headers: {
        'Cache-Control': 's-maxage=3600, stale-while-revalidate=86400',
      },
    });
  } catch (error) {
    console.error('CodeChef scraping error:', error);
    return NextResponse.json({ error: 'Failed to fetch CodeChef data' }, { status: 500 });
  }
}
