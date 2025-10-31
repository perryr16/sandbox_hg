import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export const seedDivisions = async () => {
  try {
    const AFC = await prisma.conference.findUnique({ where: { name: 'AFC' }})
    const NFC = await prisma.conference.findUnique({ where: { name: 'NFC' }})

    if (!AFC || !NFC) {
      return { status: "error", message: "Conferences not found. Please seed conferences first." }
    }

    let created = 0
    let existing = 0

    for (const div of ['AFCE', 'AFCN', 'AFCS', 'AFCW', 'NFCE', 'NFCN', 'NFCS', 'NFCW']) {
      const conf = div.startsWith('A') ? AFC : NFC
      const existingDiv = await prisma.division.findUnique({ where: { name: div } })

      await prisma.division.upsert({
        where: { name: div },
        update: {},
        create: {
          name: div,
          conference: {
            connect: { id: conf.id }
          }
        }
      })

      if (existingDiv) {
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
    console.error('Error seeding divisions:', error)
    return { status: "error", error: String(error) }
  }
}
