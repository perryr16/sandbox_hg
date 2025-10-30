import { Prisma } from '@prisma/client'

export type TeamWithRelations<T extends {
  conference?: boolean
  division?: boolean
  record?: boolean
} = { conference: true; division: true; record: true }> = Prisma.TeamGetPayload<{
  include: T
}>