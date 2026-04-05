// Competitive Programming platform types

export interface PlatformProfile {
  handle: string;
  rating: number;
  maxRating: number;
  rank: string;
  problemsSolved: number;
  profileUrl: string;
}

export interface RatingPoint {
  date: number; // unix timestamp
  rating: number;
  contestName?: string;
}

export interface HeatmapDay {
  date: string; // YYYY-MM-DD
  count: number;
  platforms: {
    codeforces: number;
    leetcode: number;
    codechef: number;
  };
}

export interface DifficultyBucket {
  label: string;
  count: number;
  color: string;
}

export interface TopicCount {
  tag: string;
  count: number;
}

// Codeforces
export interface CFData {
  profile: PlatformProfile;
  ratingHistory: RatingPoint[];
  difficultyDistribution: DifficultyBucket[];
  topicDistribution: TopicCount[];
  heatmap: Record<string, number>; // date -> count
}

// LeetCode
export interface LCData {
  profile: PlatformProfile;
  ratingHistory: RatingPoint[];
  difficultyDistribution: DifficultyBucket[];
  topicDistribution: TopicCount[];
  heatmap: Record<string, number>;
}

// CodeChef
export interface CCData {
  profile: PlatformProfile;
  ratingHistory: RatingPoint[];
  difficultyDistribution: DifficultyBucket[];
  heatmap: Record<string, number>;
}

export interface CPStats {
  codeforces: CFData | null;
  leetcode: LCData | null;
  codechef: CCData | null;
  combinedHeatmap: HeatmapDay[];
  combinedTopics: TopicCount[];
  totalProblemsSolved: number;
  loading: boolean;
  error: string | null;
}
