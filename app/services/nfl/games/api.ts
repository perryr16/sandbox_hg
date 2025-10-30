import { PrismaClient } from '@prisma/client';
import { getCurrentNFLWeek } from '../weekUtils';

const prisma = new PrismaClient();

/**
 * Gets games for the current NFL week with team records
 * Returns formatted strings: "away abv (record) @ home abv (record)"
 */
export async function getGamesForCurrentWeek(weekOverride?: number): Promise<string[]> {
  let currentWeek = weekOverride || getCurrentNFLWeek();

  const now = new Date();

  // Only auto-advance to next week if no specific week was requested
  if (!weekOverride) {
    // Check if all games in the current week have already been played
    // If so, move to the next week to show upcoming games
    const currentWeekGames = await prisma.game.findMany({
      where: { week: currentWeek },
      select: { kickoff: true },
    });

    const allGamesPlayed = currentWeekGames.length > 0 && currentWeekGames.every(g => g.kickoff < now);

    if (allGamesPlayed) {
      currentWeek = Math.min(currentWeek + 1, 18);
    }
  }

  const games = await prisma.game.findMany({
    where: {
      week: currentWeek,
    },
    include: {
      away: {
        include: {
          record: true,
        },
      },
      home: {
        include: {
          record: true,
        },
      },
    },
    orderBy: {
      kickoff: 'asc',
    },
  });

  // Group games by day of week, then by hour
  // Also track the date for each day
  const groupedByDay: Record<string, Record<string, string[]>> = {};
  const dayDates: Record<string, string> = {};

  games.forEach((game) => {
    const awayRecord = game.away.record?.combined || '0-0';
    const homeRecord = game.home.record?.combined || '0-0';

    // Convert kickoff time to Mountain Time
    const kickoffDate = new Date(game.kickoff);

    // Get day of week for grouping
    const dayOfWeek = kickoffDate.toLocaleString('en-US', {
      timeZone: 'America/Denver',
      weekday: 'long'
    });

    // Get date for the day header
    if (!dayDates[dayOfWeek]) {
      dayDates[dayOfWeek] = kickoffDate.toLocaleString('en-US', {
        timeZone: 'America/Denver',
        month: 'short',
        day: 'numeric'
      });
    }

    // Get hour for sub-grouping
    const hourKey = kickoffDate.toLocaleString('en-US', {
      timeZone: 'America/Denver',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });

    const gameString = `${game.away.abv} (${awayRecord}) @ ${game.home.abv} (${homeRecord})`;

    if (!groupedByDay[dayOfWeek]) {
      groupedByDay[dayOfWeek] = {};
    }
    if (!groupedByDay[dayOfWeek][hourKey]) {
      groupedByDay[dayOfWeek][hourKey] = [];
    }
    groupedByDay[dayOfWeek][hourKey].push(gameString);
  });

  // Find hot games (NE, DET, or both teams with winning records)
  const hotGames: string[] = [];
  games.forEach((game) => {
    const awayRecord = game.away.record?.combined || '0-0';
    const homeRecord = game.home.record?.combined || '0-0';

    // Check if NE or DET is playing
    const isFavoriteTeam = game.away.abv === 'NE' || game.home.abv === 'NE' ||
                          game.away.abv === 'DET' || game.home.abv === 'DET';

    // Check if both teams have winning records
    const awayRecordMatch = awayRecord.match(/(\d+)-(\d+)/);
    const homeRecordMatch = homeRecord.match(/(\d+)-(\d+)/);
    let bothWinning = false;

    if (awayRecordMatch && homeRecordMatch) {
      const awayWins = parseInt(awayRecordMatch[1]);
      const awayLosses = parseInt(awayRecordMatch[2]);
      const homeWins = parseInt(homeRecordMatch[1]);
      const homeLosses = parseInt(homeRecordMatch[2]);
      bothWinning = awayWins > awayLosses && homeWins > homeLosses;
    }

    if (isFavoriteTeam || bothWinning) {
      const kickoffDate = new Date(game.kickoff);
      const kickoffMT = kickoffDate.toLocaleString('en-US', {
        timeZone: 'America/Denver',
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      });
      hotGames.push(`${game.away.abv} (${awayRecord}) @ ${game.home.abv} (${homeRecord}) - ${kickoffMT}`);
    }
  });

  // Format into array of strings with headers
  const result: string[] = [];

  // Add Hot Games section if there are any
  if (hotGames.length > 0) {
    result.push('--- HOT GAMES ---');
    hotGames.forEach(game => {
      result.push(`  ${game}`);
    });
    result.push(''); // Empty line after hot games
  }

  const dayOrder = ['Thursday', 'Friday', 'Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday'];

  dayOrder.forEach(day => {
    if (groupedByDay[day]) {
      const dateStr = dayDates[day] ? ` (${dayDates[day]})` : '';
      result.push(`--- ${day}${dateStr} ---`);
      Object.entries(groupedByDay[day])
        .sort(([timeA], [timeB]) => timeA.localeCompare(timeB))
        .forEach(([time, gamesAtTime]) => {
          result.push(`  ${time}`);
          gamesAtTime.forEach(game => {
            result.push(`    ${game}`);
          });
        });
      result.push(''); // Empty line between days
    }
  });

  return result;
}
