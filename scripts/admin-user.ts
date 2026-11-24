/**
 * Creates the admin user, or updates its password if it already exists.
 * Running it again with the same values changes nothing harmful.
 *
 *   pnpm payload run scripts/admin-user.ts <email> '<password>' [name]
 *
 * Quote the password in single quotes so the shell leaves characters like ! alone.
 * The password is passed on the command line and never stored in the repo.
 */
import { getPayload } from 'payload'

import config from '@payload-config'

const args = process.argv.slice(2).filter((a) => !a.endsWith('admin-user.ts'))
const [email, password, name = 'Admin'] = args

if (!email || !password) {
  console.error("Usage: pnpm payload run scripts/admin-user.ts <email> '<password>' [name]")
  process.exit(1)
}

const payload = await getPayload({ config })

const existing = (
  await payload.find({ collection: 'users', where: { email: { equals: email.toLowerCase() } }, limit: 1, depth: 0 })
).docs[0]

if (existing) {
  await payload.update({ collection: 'users', id: existing.id, data: { password, name: existing.name || name } })
  // Clears a lockout left by failed login attempts.
  await payload.db.updateOne({ collection: 'users', id: existing.id, data: { loginAttempts: 0, lockUntil: null } })
  console.log(`Updated password for ${email}`)
} else {
  await payload.create({ collection: 'users', data: { email, password, name } })
  console.log(`Created ${email}`)
}

process.exit(0)
