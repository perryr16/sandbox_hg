import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export const seedConferences = async () => {
  try {
    let created = 0
    let existing = 0

    for (const conf of ['AFC', 'NFC']) {
      const existingConf = await prisma.conference.findUnique({ where: { name: conf } })

      await prisma.conference.upsert({
        where: { name: conf },
        update: {},
        create: { name: conf }
      })

      if (existingConf) {
        existing++
      } else {
        created++
      }
    }

    return {
      status: "success",
      created,
      existing,
      total: created + existing
    }
  } catch (error) {
    console.error('Error seeding conferences:', error)
    return { status: "error", error: String(error) }
  }
}
