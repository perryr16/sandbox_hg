import { PrismaClient } from '@prisma/client'
import { getGamesByTeam } from '../teams/api'

const prisma = new PrismaClient()

export const seedGames = async () => {
  try {
    const teams = await prisma.team.findMany()

    if (teams.length === 0) {
      return { status: "error", message: "No teams found. Please seed teams first." }
    }

    const teamMap = Object.fromEntries(teams.map(t => [t.abv, t.id]))
    let gamesCreated = 0
    let gamesUpdated = 0
    let errors = 0

    for (const team of teams) {
      try {
        const { events } = await getGamesByTeam(team.apiId)
        if (!events || events.length === 0) continue

        for (const { shortName, week, date } of events) {
          try {
            const weekNum = week.number
            const [away, home] = shortName.split(/ @ | VS /)
            const awayId = teamMap[away]
            const homeId = teamMap[home]
            const kickoff = new Date(date)
            const data = { week: weekNum, homeId, awayId, abv: shortName, kickoff }

            const existingGame = await prisma.game.findUnique({
              where: {
                week_homeId_awayId: {
                  week: weekNum,
                  homeId: homeId,
                  awayId: awayId,
                }
              }
            })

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

            if (existingGame) {
              gamesUpdated++
            } else {
              gamesCreated++
            }
          } catch (error) {
            console.error(`Error processing game ${shortName}:`, error)
            errors++
          }
        }
      } catch (error) {
        console.error(`Error fetching games for team ${team.abv}:`, error)
        errors++
      }
    }

    return {
      status: "success",
      gamesCreated,
      gamesUpdated,
      errors,
      total: gamesCreated + gamesUpdated
    }
  } catch (error) {
    console.error('Error seeding games:', error)
    return { status: "error", error: String(error) }
  }
}
