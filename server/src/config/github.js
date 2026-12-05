export const githubConfig = {
  username: 'julie249',
  cacheTtlMs: 30 * 60 * 1000, // 30 minutes
  // Strict allow-list: only the 3 curated CV projects are fetched & merged
  allowedRepos: {
    syncboard: 'SyncBoard',
    'trip-pulse': 'TripPulse',
    'disaster-mate': 'DisasterMate',
  },
};
