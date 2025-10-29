import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export const seedDivisions = async () => {
  const AFC = await prisma.conference.findUnique({ where: { name: 'AFC' }})
  const NFC = await prisma.conference.findUnique({ where: { name: 'NFC' }})

  for (const div of ['AFCE', 'AFCN', 'AFCS', 'AFCW', 'NFCE', 'NFCN', 'NFCS', 'NFCW']) {
    const conf = div.startsWith('A') ? AFC : NFC
    await prisma.division.upsert({
      where: { name: div },
      update: {},
      create: {
        name: div,
        conference: {
          connect: { id: conf!.id }
        }
      }
    })
  }
}
