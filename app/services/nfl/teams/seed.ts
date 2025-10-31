import { PrismaClient } from '@prisma/client'
import { seedConferences } from '../conferences/seed'
import { seedDivisions } from '../divisions/seed'
import { getTeamRecordFromAPI, getTeamsFromAPI } from './api'
import { getConferenceIdByAbbreviation, getDivisionIdByAbbreviation } from '../utils'

const prisma = new PrismaClient()

export const seedTeams = async () => {
  try {
    await seedConferences()
    await seedDivisions()

    const existingTeams = await prisma.team.count()

    if (existingTeams >= 32) {
      return { status: "skipped", message: "Teams already seeded", count: existingTeams }
    }

    const response = await getTeamsFromAPI()
    const sports = response.sports[0]
    const league = sports.leagues[0]
    const teams = league.teams

    const teamDatas = []
    for (const teamData of teams) {
      const { team } = teamData
      const confId = await getConferenceIdByAbbreviation(team.abbreviation)
      const divId = await getDivisionIdByAbbreviation(team.abbreviation)

      teamDatas.push({
        abv: team.abbreviation,
        name: team.displayName,
        city: team.location,
        mascot: team.nickname,
        img: team.logos[0].href,
        apiId: team.id,
        conferenceId: confId,
        divisionId: divId
      })
    }

    await prisma.team.createMany({
      data: teamDatas,
      skipDuplicates: true,
    })

    return { status: "success", count: teamDatas.length }
  } catch (error) {
    console.error('Error seeding teams:', error)
    return { status: "error", error: String(error) }
  }
}

export const seedRecord = async (teamApiId: string) => {
  try {
    const team = await prisma.team.findUnique({ where: { apiId: teamApiId } })
    if (!team) {
      console.warn(`Team not found for apiId: ${teamApiId}`)
      return { status: 'skipped', teamApiId, reason: 'team not found' }
    }

    const response = await getTeamRecordFromAPI(teamApiId)

    if (!response || !response.items) {
      console.warn(`No record data for team: ${teamApiId}`)
      return { status: 'skipped', teamApiId, reason: 'no record data' }
    }

    const overall = response.items.find((item: any) => item.name === 'overall')
    if (!overall) {
      console.warn(`No overall record for team: ${teamApiId}`)
      return { status: 'skipped', teamApiId, reason: 'no overall record' }
    }

    const combined = overall.summary
    const [wins, losses] = combined.split('-').map((s: string) => parseInt(s))
    const pct = parseFloat((parseInt(wins) / (parseInt(wins) + parseInt(losses))).toFixed(3))
    const data = {combined, wins, losses, pct}

    await prisma.record.upsert({
      where: { teamId: team.id },
      create: {teamId: team.id, ...data},
      update: data,
    })

    return { status: 'success', teamApiId, record: combined }
  } catch (error) {
    console.error(`Error seeding record for team ${teamApiId}:`, error)
    return { status: 'error', teamApiId, error: String(error) }
  }
}

export const seedRecords = async () => {
  try {
    const teamApiIds = await prisma.team.findMany({ select: { apiId: true } })
    const results = []

    for (const { apiId } of teamApiIds) {
      const result = await seedRecord(apiId)
      results.push(result)
    }

    const successful = results.filter(r => r.status === 'success').length
    const failed = results.filter(r => r.status === 'error').length
    const skipped = results.filter(r => r.status === 'skipped').length

    return {
      status: 'completed',
      total: results.length,
      successful,
      failed,
      skipped,
      results
    }
  } catch (error) {
    console.error('Error seeding records:', error)
    return {
      status: 'error',
      error: String(error)
    }
  }
}