import { PrismaClient } from '@prisma/client'
import { seedConferences } from '../conferences/seed'
import { seedDivisions } from '../divisions/seed'
import { getTeamRecordFromAPI, getTeamsFromAPI } from './api'
import { getConferenceIdByAbbreviation, getDivisionIdByAbbreviation } from '../utils'
import { getGamesByTeam } from '../teams/api'
import { get } from 'http'
import { u } from 'motion/react-client'

const prisma = new PrismaClient()

export const seedGames = async () => {
  const teams = await prisma.team.findMany()
  const teamMap = Object.fromEntries(teams.map(t => [t.abv, t.id]))
  for (const team of teams) {
    const { events } = await getGamesByTeam(team.apiId)
    if (!events || events.length === 0) continue
    for (const { shortName, week, date } of events) {
      const weekNum = week.number
      const [away, home] = shortName.split(/ @ | VS /)
      const awayId = teamMap[away]
      const homeId = teamMap[home]
      const kickoff = new Date(date)
      const data = { week: weekNum, homeId, awayId, abv: shortName, kickoff }

      await prisma.game.upsert({
        where: {
          week_homeId_awayId: {
            week: weekNum,
            homeId: homeId,
            awayId: awayId,
          }
        },
        create: data,
        update: data
      })
    }
  }
}
