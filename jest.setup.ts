import { execSync } from 'child_process'
import { Client } from 'pg'
import { PrismaClient } from '@prisma/client'
import { randomUUID } from 'crypto'

const prisma = new PrismaClient()
let testDbName = ''

beforeAll(async () => {
  // 1. Connect to Postgres (template DB)
  const client = new Client({
    connectionString: process.env.DATABASE_URL!.replace(/\/[^/]+$/, '/postgres'),
  })
  await client.connect()

  // 2. Create a unique test DB
  testDbName = `test_${randomUUID().replace(/-/g, '')}`
  await client.query(`CREATE DATABASE ${testDbName}`)
  await client.end()

  // 3. Point Prisma to it
  process.env.DATABASE_URL = process.env.DATABASE_URL!.replace(/\/[^/]+$/, `/${testDbName}`)

  // 4. Run migrations
  execSync('npx prisma migrate deploy', { stdio: 'inherit' })

  await prisma.$connect()
})

afterAll(async () => {
  await prisma.$disconnect()

  // 5. Drop the test DB
  const client = new Client({
    connectionString: process.env.DATABASE_URL!.replace(/\/[^/]+$/, '/postgres'),
  })
  await client.connect()
  await client.query(`DROP DATABASE ${testDbName} WITH (FORCE)`)
  await client.end()
})