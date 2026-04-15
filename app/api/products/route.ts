import { NextResponse } from "next/server"
import { shopProducts } from "@/lib/shop-products"

function parsePriceToNumber(price: string): number {
  // Handles values like "€4,333"
  const cleaned = price.replace(/[^\d.]/g, "")
  const n = Number(cleaned)
  return Number.isFinite(n) ? n : 0
}

export async function GET() {
  const items = shopProducts.map((p) => ({
    id: p.id,
    name: p.name,
    image: p.image,
    price: parsePriceToNumber(p.price),
    description:
      "A signature piece from the LuxeSofa collection—crafted with premium materials and designed to elevate modern spaces.",
  }))

  return NextResponse.json({ items })
}

