import { NextResponse } from 'next/server';

const LC_USERNAME = 'Soham_Margaj';
const LC_GRAPHQL = 'https://leetcode.com/graphql';

const QUERIES = {
  userProfile: `
    query getUserProfile($username: String!) {
      matchedUser(username: $username) {
        username
        profile {
          ranking
        }
        submitStats: submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }
    }
  `,
  userCalendar: `
    query userProfileCalendar($username: String!, $year: Int) {
      matchedUser(username: $username) {
        userCalendar(year: $year) {
          activeYears
          streak
          totalActiveDays
          submissionCalendar
        }
      }
    }
  `,
  contestRanking: `
    query getUserContestRanking($username: String!) {
      userContestRanking(username: $username) {
        attendedContestsCount
        rating
        globalRanking
        topPercentage
      }
      userContestRankingHistory(username: $username) {
        attended
        rating
        ranking
        contest {
          title
          startTime
        }
      }
    }
  `,
  tagProblemCounts: `
    query skillStats($username: String!) {
      matchedUser(username: $username) {
        tagProblemCounts {
          advanced {
            tagName
            tagSlug
            problemsSolved
          }
          intermediate {
            tagName
            tagSlug
            problemsSolved
          }
          fundamental {
            tagName
            tagSlug
            problemsSolved
          }
        }
      }
    }
  `,
};

async function lcQuery(query: string, variables: Record<string, unknown>) {
  const res = await fetch(LC_GRAPHQL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Referer': 'https://leetcode.com',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    },
    body: JSON.stringify({ query, variables }),
  });
  return res.json();
}

export async function GET() {
  try {
    const currentYear = new Date().getFullYear();
    const [profileData, calendarData, contestData, tagData] = await Promise.all([
      lcQuery(QUERIES.userProfile, { username: LC_USERNAME }),
      lcQuery(QUERIES.userCalendar, { username: LC_USERNAME, year: currentYear }),
      lcQuery(QUERIES.contestRanking, { username: LC_USERNAME }),
      lcQuery(QUERIES.tagProblemCounts, { username: LC_USERNAME }),
    ]);

    // Profile
    const user = profileData?.data?.matchedUser;
    const stats = user?.submitStats?.acSubmissionNum || [];
    const totalSolved = stats.find((s: { difficulty: string }) => s.difficulty === 'All')?.count || 0;
    const contestRanking = contestData?.data?.userContestRanking;

    const profile = {
      handle: LC_USERNAME,
      rating: Math.round(contestRanking?.rating || 0),
      maxRating: Math.round(contestRanking?.rating || 0),
      rank: `Top ${Math.round(contestRanking?.topPercentage || 0)}%`,
      problemsSolved: totalSolved,
      profileUrl: `https://leetcode.com/u/${LC_USERNAME}/`,
    };

    // Rating history
    const ratingHistory = (contestData?.data?.userContestRankingHistory || [])
      .filter((entry: { attended: boolean }) => entry.attended)
      .map((entry: { contest: { startTime: number; title: string }; rating: number }) => ({
        date: entry.contest.startTime * 1000,
        rating: Math.round(entry.rating),
        contestName: entry.contest.title,
      }));

    // Difficulty distribution
    const difficultyColors: Record<string, string> = {
      Easy: '#00B8A3',
      Medium: '#FFC01E',
      Hard: '#FF375F',
    };
    const difficultyDistribution = stats
      .filter((s: { difficulty: string }) => s.difficulty !== 'All')
      .map((s: { difficulty: string; count: number }) => ({
        label: s.difficulty,
        count: s.count,
        color: difficultyColors[s.difficulty] || '#808080',
      }));

    // Heatmap from submission calendar
    const heatmap: Record<string, number> = {};
    try {
      const calendarStr = calendarData?.data?.matchedUser?.userCalendar?.submissionCalendar;
      if (calendarStr) {
        const calendar = JSON.parse(calendarStr);
        for (const [timestamp, count] of Object.entries(calendar)) {
          const date = new Date(parseInt(timestamp) * 1000);
          const dateKey = date.toISOString().split('T')[0];
          heatmap[dateKey] = count as number;
        }
      }
    } catch {
      // ignore parse errors
    }

    // Topic distribution
    const tagCounts = tagData?.data?.matchedUser?.tagProblemCounts;
    const topicMap: Record<string, number> = {};
    if (tagCounts) {
      for (const level of ['fundamental', 'intermediate', 'advanced']) {
        const tags = tagCounts[level] || [];
        for (const tag of tags) {
          if (tag.problemsSolved > 0) {
            topicMap[tag.tagName] = (topicMap[tag.tagName] || 0) + tag.problemsSolved;
          }
        }
      }
    }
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
    console.error('LeetCode API error:', error);
    return NextResponse.json({ error: 'Failed to fetch LeetCode data' }, { status: 500 });
  }
}
