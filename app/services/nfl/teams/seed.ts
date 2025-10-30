import { PrismaClient } from '@prisma/client'
import { seedConferences } from '../conferences/seed'
import { seedDivisions } from '../divisions/seed'
import { getTeamRecordFromAPI, getTeamsFromAPI } from './api'
import { getConferenceIdByAbbreviation, getDivisionIdByAbbreviation } from '../utils'

const prisma = new PrismaClient()

export const seedTeams = async () => {
  await seedConferences()
  await seedDivisions()

  const existingTeams = await prisma.team.count()
  if (existingTeams < 32) {
    try {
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
      console.error(error)
      throw error
    }
  }
}

export const seedRecord = async (teamApiId: string) => {
  const team = await prisma.team.findUnique({ where: { apiId: teamApiId } })
  if (!team) return

  const response = await getTeamRecordFromAPI(teamApiId)
  const overall = response.items.find((item: any) => item.name === 'overall')
  const combined = overall.summary
  const [wins, losses] = combined.split('-').map((s: string) => parseInt(s))
  const pct = parseFloat((parseInt(wins) / (parseInt(wins) + parseInt(losses))).toFixed(3))
  const data = {combined, wins, losses, pct}
  
  const record = await prisma.record.upsert({
    where: { teamId: team.id },
    create: {teamId: team.id, ...data},
    update: data,
  })

}

export const seedRecords = async () => {
  const teamApiIds = await prisma.team.findMany({ select: { apiId: true } })
  for (const { apiId } of teamApiIds) {
    await seedRecord(apiId)
  }

}