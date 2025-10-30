/**
 * Calculates the current NFL week based on the date
 * 2025 Season (2025-2026)
 * Season starts: September 7, 2025 (Week 1)
 * Week 9 is around October 30, 2025
 * Regular season ends: January 4, 2026
 * Weeks 1-18
 */
export function getCurrentNFLWeek(): number {
  const now = new Date();

  // Week 1 starts September 7, 2025 (8 weeks before Oct 30)
  const seasonStart = new Date('2025-09-07T00:00:00');
  const seasonEnd = new Date('2026-01-04T23:59:59');

  // If before season, return week 1
  if (now < seasonStart) {
    return 1;
  }

  // If after season, return week 18
  if (now > seasonEnd) {
    return 18;
  }

  // Calculate days elapsed since season start
  const msPerDay = 24 * 60 * 60 * 1000;
  const msSinceStart = now.getTime() - seasonStart.getTime();
  const daysElapsed = Math.floor(msSinceStart / msPerDay);

  // Each week is 7 days
  const weeksElapsed = Math.floor(daysElapsed / 7);

  // Week number is 1-indexed (week 1, week 2, etc.)
  const currentWeek = Math.min(weeksElapsed + 1, 18);

  return currentWeek;
}
