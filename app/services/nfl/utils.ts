import { PrismaClient, Conference, Division } from '@prisma/client'

const prisma = new PrismaClient()

export const getConferenceIdByAbbreviation = async (abv: string): Promise<number> => {
  const AFC = await prisma.conference.findUnique({ where: { name: 'AFC'}})
  const NFC = await prisma.conference.findUnique({ where: { name: 'NFC'}})

  const confMap: Record<string, Conference> = {
    'ARI': NFC!,
    'ATL': NFC!,
    'BAL': AFC!,
    'BUF': AFC!,
    'CAR': NFC!,
    'CHI': NFC!,
    'CIN': AFC!,
    'CLE': AFC!,
    'DAL': NFC!,
    'DEN': AFC!,
    'DET': NFC!,
    'GB': NFC!,
    'HOU': AFC!,
    'IND': AFC!,
    'JAX': AFC!,
    'KC': AFC!,
    'LV': AFC!,
    'LAC': AFC!,
    'LAR': NFC!,
    'MIA': AFC!,
    'MIN': NFC!,
    'NE': AFC!,
    'NO': NFC!,
    'NYG': NFC!,
    'NYJ': AFC!,
    'PHI': NFC!,
    'PIT': AFC!,
    'SF': NFC!,
    'SEA': NFC!,
    'TB': NFC!,
    'TEN': AFC!,
    'WSH': NFC!,
  }
  return confMap[abv].id
}

export const getDivisionIdByAbbreviation = async (abv: string): Promise<number> => {
  const AFCE = await prisma.division.findUnique({ where: { name: 'AFCE' } })
  const AFCN = await prisma.division.findUnique({ where: { name: 'AFCN' } })
  const AFCS = await prisma.division.findUnique({ where: { name: 'AFCS' } })
  const AFCW = await prisma.division.findUnique({ where: { name: 'AFCW' } })
  const NFCE = await prisma.division.findUnique({ where: { name: 'NFCE' } })
  const NFCN = await prisma.division.findUnique({ where: { name: 'NFCN' } })
  const NFCS = await prisma.division.findUnique({ where: { name: 'NFCS' } })
  const NFCW = await prisma.division.findUnique({ where: { name: 'NFCW' } })

  const divMap: Record<string, Division> = {
    'ARI': NFCW!,
    'ATL': NFCS!,
    'BAL': AFCN!,
    'BUF': AFCE!,
    'CAR': NFCS!,
    'CHI': NFCN!,
    'CIN': AFCN!,
    'CLE': AFCN!,
    'DAL': NFCE!,
    'DEN': AFCW!,
    'DET': NFCN!,
    'GB': NFCN!,
    'HOU': AFCS!,
    'IND': AFCS!,
    'JAX': AFCS!,
    'KC': AFCW!,
    'LV': AFCW!,
    'LAC': AFCW!,
    'LAR': NFCW!,
    'MIA': AFCE!,
    'MIN': NFCN!,
    'NE': AFCE!,
    'NO': NFCS!,
    'NYG': NFCE!,
    'NYJ': AFCE!,
    'PHI': NFCE!,
    'PIT': AFCN!,
    'SF': NFCW!,
    'SEA': NFCW!,
    'TB': NFCS!,
    'TEN': AFCS!,
    'WSH': NFCE!,
  }
  return divMap[abv].id
}
