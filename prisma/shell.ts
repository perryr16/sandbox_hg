import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export const { team, conference, division, game, record, weekGames } = prisma
export { prisma }

export default { prisma, team, conference, division, game, record, weekGames }