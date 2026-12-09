import sharp from 'sharp'
import { mkdirSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')

const sizes = [72, 96, 128, 144, 152, 192, 384, 512]
const inputPath = join(root, 'public/eut/assets/eut-images/logo.jpg')
const outputDir = join(root, 'public/icons')

mkdirSync(outputDir, { recursive: true })

for (const size of sizes) {
  await sharp(inputPath)
    .resize(size, size, { fit: 'cover', position: 'centre' })
    .png()
    .toFile(join(outputDir, `icon-${size}x${size}.png`))
  console.log(`✓ icon-${size}x${size}.png`)
}

// Also generate apple-touch-icon (180x180)
await sharp(inputPath)
  .resize(180, 180, { fit: 'cover', position: 'centre' })
  .png()
  .toFile(join(outputDir, 'apple-touch-icon.png'))
console.log('✓ apple-touch-icon.png')

// favicon (32x32)
await sharp(inputPath)
  .resize(32, 32, { fit: 'cover', position: 'centre' })
  .png()
  .toFile(join(outputDir, 'favicon-32x32.png'))
console.log('✓ favicon-32x32.png')

console.log('\n🎉 All icons generated in /public/icons/')
