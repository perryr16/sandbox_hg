// import { seedRecords } from '../app/api/nfl/route'
import { seedTeams, seedRecord } from '../app/services/nfl/teams/seed' 
import { PrismaClient, Team } from '@prisma/client'
import { TeamWithRelations } from '@/app/types'
import { debug } from 'console'

console.log('Using DB:', process.env.DATABASE_URL)
const prisma = new PrismaClient()

afterAll(async () => {
  await prisma.$disconnect()
})

test.skip('fetch remote nfl team api response', async () => {
  const response = await seedTeams()
  const teams: TeamWithRelations[] = await prisma.team.findMany({
    include: {
      conference: true,
      division: true
    }
  })
  const confs = await prisma.conference.findMany()
  const divs = await prisma.division.findMany()

  expect(teams.length).toEqual(32)
  expect(confs.length).toEqual(2)
  expect(divs.length).toEqual(8)
  const pats = teams.find((t) => t.abv === 'NE')
  const lions = teams.find((t) => t.abv === 'DET')
  expect(pats).toBeDefined()
  expect(pats!.conference).toEqual(confs.find((c) => c.name === 'AFC'))
  expect(pats!.division).toEqual(divs.find((d) => d.name === 'AFCE'))
  expect(lions).toBeDefined()
  expect(lions!.conference).toEqual(confs.find((c) => c.name === 'NFC'))
  expect(lions!.division).toEqual(divs.find((d) => d.name === 'NFCN'))
})

test('fetch and update nfl records', async () => {
  const pats: Team = await prisma.team.findUnique({ where: { abv: 'NE' }})
  const response = await seedRecord(pats.apiId)
  console.log('RESPONSE:', response)
  debugger
})