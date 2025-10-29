import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export const seedConferences = async () => {
  for (const conf of ['AFC', 'NFC']) {
    await prisma.conference.upsert({
      where: { name: conf },
      update: {},
      create: { name: conf }
    })
  }
}
