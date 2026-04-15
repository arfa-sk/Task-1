import fs from "node:fs"
import path from "node:path"

const projectRoot = process.cwd()
const publicDir = path.join(projectRoot, "public")
const outFile = path.join(projectRoot, "lib", "shop-products.ts")

const exts = new Set([".png", ".jpg", ".jpeg", ".webp"])
const excludePrefixes = ["placeholder-"]
const excludeNames = new Set([
  "apple-icon.png",
  "icon.svg",
  "icon-dark-32x32.png",
  "icon-light-32x32.png",
  "placeholder.jpg",
  "placeholder.svg",
  "placeholder-logo.png",
  "placeholder-logo.svg",
  "placeholder-user.jpg",
])

const excludeExact = new Set([
  "hero.jpeg",
  "lunar-gray-interior.png",
  "martian-red-interior.png",
  "minimalist-furniture-showroom.png",
])

function titleFromFilename(file) {
  const base = file.replace(/\.[^.]+$/, "")
  return base
    .split("-")
    .map((w) => (w.length ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ")
}

function stablePriceCents(key) {
  // Deterministic pseudo-price in € based on filename chars
  let h = 0
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0
  const euros = 1290 + (h % 5200) // 1290..6489
  return euros * 100
}

function formatEuro(cents) {
  const euros = Math.round(cents / 100)
  return "€" + euros.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
}

if (!fs.existsSync(publicDir)) {
  console.error("public/ not found:", publicDir)
  process.exit(1)
}

const files = fs.readdirSync(publicDir).filter((f) => exts.has(path.extname(f).toLowerCase()))

const productFiles = files
  .filter((f) => !excludeNames.has(f))
  .filter((f) => !excludeExact.has(f))
  .filter((f) => !excludePrefixes.some((p) => f.startsWith(p)))

const products = productFiles
  .sort((a, b) => a.localeCompare(b))
  .map((file, idx) => {
    const name = titleFromFilename(file)
    const price = formatEuro(stablePriceCents(file))
    return {
      id: String(idx + 1),
      name,
      price,
      image: `/${file}`,
    }
  })

fs.mkdirSync(path.dirname(outFile), { recursive: true })

const content = `export type ShopProduct = {
  id: string
  name: string
  price: string
  image: string
}

export const shopProducts: ShopProduct[] = ${JSON.stringify(products, null, 2)}
`

fs.writeFileSync(outFile, content, "utf8")
console.log("Wrote", path.relative(projectRoot, outFile), "(", products.length, "products )")

