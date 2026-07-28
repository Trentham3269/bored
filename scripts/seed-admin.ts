import { Hash } from '@adonisjs/hash'
import { Scrypt } from '@adonisjs/hash/drivers/scrypt'
import { eq } from 'drizzle-orm'
import { db } from '../server/utils/db'
import { users } from '../server/database/schema'

// Mirrors nuxt-auth-utils' default hashPassword() (Scrypt, no custom options),
// so hashes produced here verify correctly against server/api/login.post.ts.
const hash = new Hash(new Scrypt({}))

async function main() {
  const email = process.env.SEED_ADMIN_EMAIL ?? process.argv[2]
  const password = process.env.SEED_ADMIN_PASSWORD ?? process.argv[3]

  if (!email || !password) {
    console.error('Usage: npm run seed:admin -- <email> <password>')
    console.error('   or: SEED_ADMIN_EMAIL=... SEED_ADMIN_PASSWORD=... npm run seed:admin')
    process.exit(1)
  }

  const passwordHash = await hash.make(password)
  const [existing] = await db.select().from(users).where(eq(users.email, email))

  if (existing) {
    await db.update(users).set({ passwordHash, role: 'admin' }).where(eq(users.id, existing.id))
    console.log(`Updated existing user "${email}" to admin with the new password.`)
  } else {
    await db.insert(users).values({ email, passwordHash, role: 'admin' })
    console.log(`Created admin user "${email}".`)
  }
}

main().then(() => process.exit(0)).catch((err) => {
  console.error(err)
  process.exit(1)
})
