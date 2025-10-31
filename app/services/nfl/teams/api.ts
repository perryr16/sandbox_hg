import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const fetchTeamsFromDB = async () => {
  return await prisma.team.findMany();
}

export const fetchTeamGamesFromDB = async (teamId: string | null) => {
  const teams = await prisma.team.findMany({
    include: {
      record: true,
      conference: true,
    },
    orderBy: {
      name: 'asc',
    },
  });
  const teamRecordMap: Record<string, string> = {}
  teams.forEach(team => {
    teamRecordMap[team.abv] = team.record?.combined ?? '0-0';
  });

  const team = await prisma.team.findUnique({
    where: { id: teamId ? parseInt(teamId) : -1 },
    include: {
      awayGames: true,
      homeGames: true
    }
  });
  if (!team) return 'No such team.'

  const games = [...(team?.awayGames || []), ...(team?.homeGames || [])];
  games.sort((a, b) => a.kickoff.getTime() - b.kickoff.getTime());
  const result: string[] = [` --- ${team.abv} Schedule ---`, ''];
  games.forEach((game) => {
    const isHome = game.homeId === team?.id;
    const abvs = game.abv.split(/ @ | vs /i);
    const oppAbv = isHome ? abvs[0] : abvs[1];
    const record = teamRecordMap[oppAbv] || '0-0';
    const dateStr = game.kickoff.toLocaleDateString('en-US', { weekday: 'short', month: 'numeric', day: 'numeric' }).replace(',', '');
    const gameStr = `${isHome ? 'vs' : ' @'} ${oppAbv} (${record}) ${dateStr}`;
    result.push(gameStr);
  })
  return result;
}

export const getTeamsFromAPI = async () => {
  return fetch("https://site.api.espn.com/apis/site/v2/sports/football/nfl/teams")
    .then(r => r.json())
}

export const getGamesFromAPI = async () => {
  return fetch("https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard")
    .then(r => r.json())
}

export const getStandingsFromAPI = async () => {
  return fetch("https://api-american-football.p.rapidapi.com/standings?league=1&season=2025", {
    "method": "GET",
    "headers": {
      "x-rapidapi-host": "api-american-football.p.rapidapi.com",
      "x-rapidapi-key": process.env.RAPID_KEY!,
    }
  }).then(r => r.json())
}

export const getTeamRecordFromAPI = async (teamApiId: string, year='2025') => {
  return fetch(`https://nfl-api-data.p.rapidapi.com/nfl-team-record?id=${teamApiId}&year=${year}`, {
    "method": "GET",
    "headers": {
      "x-rapidapi-host": "nfl-api-data.p.rapidapi.com",
      "x-rapidapi-key": process.env.RAPID_KEY!,
    }
  }).then(r => r.json())
}

export const getGamesByTeam = async (teamApiId: string) => {
  return fetch(`https://nfl-api-data.p.rapidapi.com/nfl-team-schedule?id=${teamApiId}`, {
    "method": "GET",
    "headers": {
      "x-rapidapi-host": "nfl-api-data.p.rapidapi.com",
      "x-rapidapi-key": process.env.RAPID_KEY!,
    }
  }).then(r => r.json())
}