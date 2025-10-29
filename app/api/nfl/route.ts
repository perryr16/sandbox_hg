import { NextResponse } from "next/server"
import { PrismaClient } from '@prisma/client'
import { getTeamsFromAPI, getGamesFromAPI, getStandingsFromAPI, getTeamRecordFromAPI } from '@/app/services/nfl/teams/api'
import { seedTeams } from '@/app/services/nfl/teams/seed'

const prisma = new PrismaClient()

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const type = searchParams.get("type")
  const reqMap: Record<string, () => Promise<any>> = {
    "teams": getTeamsFromAPI,
    "standings": getStandingsFromAPI,
    "games": getGamesFromAPI,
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
  const reqMap: Record<string, () => Promise<any>> = {
    "test-create": testCreateTeam,
    "teams": seedTeams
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