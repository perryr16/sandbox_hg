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