import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * Gets NFL standings from the database
 * Returns teams organized by conference and sorted by record
 */
export async function getStandingsFromDB(): Promise<string[]> {
  // Fetch all teams with their conference and record
  const teams = await prisma.team.findMany({
    include: {
      record: true,
      conference: true,
    },
    orderBy: {
      name: 'asc',
    },
  });

  // Group teams by conference
  const conferences: Record<string, typeof teams> = {};

  teams.forEach(team => {
    if (team.conference) {
      const confName = team.conference.name;
      if (!conferences[confName]) {
        conferences[confName] = [];
      }
      conferences[confName].push(team);
    }
  });

  // Sort teams within each conference by record (wins descending, then losses ascending)
  Object.keys(conferences).forEach(confName => {
    conferences[confName].sort((a, b) => {
      const aWins = a.record?.wins || 0;
      const aLosses = a.record?.losses || 0;
      const bWins = b.record?.wins || 0;
      const bLosses = b.record?.losses || 0;

      // First sort by wins (descending)
      if (bWins !== aWins) {
        return bWins - aWins;
      }

      // If wins are equal, sort by losses (ascending)
      return aLosses - bLosses;
    });
  });

  // Format output
  const result: string[] = [];

  // Sort conferences by name (AFC first, then NFC)
  const conferenceOrder = ['AFC', 'NFC'];
  const sortedConferences = conferenceOrder.filter(conf => conferences[conf]);

  sortedConferences.forEach(confName => {
    result.push(`--- ${confName} ---`);
    result.push('');

    conferences[confName].forEach((team, index) => {
      const rank = index + 1;
      const record = team.record?.combined || '0-0';
      const pct = team.record?.pct?.toFixed(3) || '.000';

      result.push(`${rank}. ${team.city} ${team.mascot} (${record}) - ${pct}`);
    });

    result.push(''); // Empty line between conferences
  });

  return result;
}
