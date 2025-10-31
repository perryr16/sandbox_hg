import { NextResponse } from "next/server"
import { PrismaClient } from '@prisma/client'
import { getTeamsFromAPI, getGamesFromAPI } from '@/app/services/nfl/teams/api'
import { seedTeams } from '@/app/services/nfl/teams/seed'
import { getGamesForCurrentWeek } from '@/app/services/nfl/games/api'
import { getStandingsFromDB } from '@/app/services/nfl/standings/api'
import { getCurrentNFLWeek } from '@/app/services/nfl/weekUtils'
import { fetchTeamsFromDB } from "@/app/services/nfl/teams/api"
import { fetchTeamGamesFromDB } from "@/app/services/nfl/teams/api"


const prisma = new PrismaClient()

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const type = searchParams.get("type")
  const week = searchParams.get("week")
  const teamId = searchParams.get("teamId")

  const reqMap: Record<string, () => Promise<any>> = {
    "teams": fetchTeamsFromDB,
    "team-games": () => fetchTeamGamesFromDB(teamId),
    "standings": getStandingsFromDB,
    "games": () => getGamesForCurrentWeek(week ? parseInt(week) : undefined),
    "current-week": async () => {
      const currentWeek = getCurrentNFLWeek();

      // Check if we should auto-advance to next week
      const now = new Date();
      const currentWeekGames = await prisma.game.findMany({
        where: { week: currentWeek },
        select: { kickoff: true },
      });

      const allGamesPlayed = currentWeekGames.length > 0 && currentWeekGames.every(g => g.kickoff < now);
      const displayWeek = allGamesPlayed ? Math.min(currentWeek + 1, 18) : currentWeek;

      return { week: displayWeek };
    },
  }
  const fn = type ? reqMap[type] : undefined;
  if (!fn) {
    return NextResponse.json({ error: "Invalid type" }, { status: 400 })
  }
  const data = await fn()
  return NextResponse.json(data)
}

export async function POST(req: Request) {
  const { searchParams } = new URL(req.url)
  const type = searchParams.get("type")

  const { seedGames } = await import('@/app/services/nfl/games/seed')
  const { seedConferences } = await import('@/app/services/nfl/conferences/seed')
  const { seedDivisions } = await import('@/app/services/nfl/divisions/seed')
  const { seedRecords } = await import('@/app/services/nfl/teams/seed')

  const reqMap: Record<string, () => Promise<any>> = {
    "test-create": testCreateTeam,
    "teams": seedTeams,
    "games": seedGames,
    "conferences": seedConferences,
    "divisions": seedDivisions,
    "records": seedRecords,
  }
  const fn = type ? reqMap[type] : undefined;
  if (!fn) {
    return NextResponse.json({ error: "Invalid type" }, { status: 400 })
  }
  const data = await fn()
  return NextResponse.json(data)
}

const testCreateTeam = async () => {
  const data = {
    name: "Test Team",
    city: "Test City",
    mascot: "TT",
    img: "https://example.com/test.png",
    abv: "TT",
  }

  try {
    await prisma.team.create({ data }).then(() => ({status: 'success'}))
    return NextResponse.json({ status: "success" })
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}


export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url)
  const type = searchParams.get("type")

  const reqMap: Record<string, () => Promise<any>> = {
    "test-delete": testDeleteTeam,
  }

  const fn = type ? reqMap[type] : undefined;
  if (!fn) {
    return NextResponse.json({ error: "Invalid type" }, { status: 400 })
  }
  const data = await fn()
  return NextResponse.json(data)
}

const testDeleteTeam = async () => {
  try {
    await prisma.team.deleteMany({
      where: {
        name: "Test Team"
      }
    });
    return NextResponse.json({ status: "success" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}