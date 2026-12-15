/**
 * Uploads one image to Media in its original format (no WebP conversion),
 * e.g. a share image that WhatsApp/Facebook must be able to show.
 *
 *   pnpm payload run scripts/upload-original.ts <file> '<alt text>'
 */
import fs from 'node:fs'
import path from 'node:path'
import { getPayload } from 'payload'

import config from '@payload-config'

const args = process.argv.slice(2).filter((a) => !a.endsWith('upload-original.ts'))
const [file, alt] = args

if (!file || !alt || !fs.existsSync(file)) {
  console.error("Usage: pnpm payload run scripts/upload-original.ts <file> '<alt text>'")
  process.exit(1)
}

const payload = await getPayload({ config })

// Only for this run: keep the file as is and skip the resized WebP copies.
const upload = payload.collections.media.config.upload
upload.formatOptions = undefined
upload.imageSizes = []

const data = fs.readFileSync(file)
const ext = path.extname(file).slice(1).toLowerCase()
const mimetype = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : `image/${ext}`

const doc = await payload.create({
  collection: 'media',
  data: { alt },
  file: { data, mimetype, name: path.basename(file), size: data.length },
})

console.log(`Uploaded: id ${doc.id}, ${doc.url}`)
process.exit(0)
