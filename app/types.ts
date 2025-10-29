import { Prisma } from '@prisma/client'

export type TeamWithRelations = Prisma.TeamGetPayload<{
  include: { conference: true; division: true }
}>