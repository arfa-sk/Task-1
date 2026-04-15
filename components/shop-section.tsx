"use client"

import { useEffect, useMemo, useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Search } from "lucide-react"
import { Reveal } from "./reveal"
import type { ShopProduct } from "@/lib/shop-products"
import { shopProducts } from "@/lib/shop-products"

export function ShopSection() {
  const [query, setQuery] = useState("")
  const [visibleCount, setVisibleCount] = useState(8)

  useEffect(() => {
    setVisibleCount(8)
  }, [query])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return shopProducts
    return shopProducts.filter((p) => p.name.toLowerCase().includes(q))
  }, [query])

  const visible = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount])
  const hasMore = visibleCount < filtered.length

  const ShopCard = ({ product }: { product: ShopProduct }) => {
    return (
      <motion.div
        className="group relative bg-white overflow-hidden"
        style={{
          borderRadius: "24px",
          boxShadow: "rgba(0, 0, 0, 0.1) 0px 10px 50px",
        }}
        whileHover={{ y: -2 }}
        transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
      >
        <div className="relative overflow-hidden" style={{ aspectRatio: "25/36" }}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            loading="lazy"
          />
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div
            className="absolute inset-0 backdrop-blur-sm"
            style={{
              maskImage: "linear-gradient(to top, black 0%, black 60%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to top, black 0%, black 60%, transparent 100%)",
            }}
          />
          <div
            className="absolute inset-0 backdrop-blur-md"
            style={{
              maskImage: "linear-gradient(to top, black 0%, black 40%, transparent 80%)",
              WebkitMaskImage: "linear-gradient(to top, black 0%, black 40%, transparent 80%)",
            }}
          />
          <div
            className="absolute inset-0 backdrop-blur-lg"
            style={{
              maskImage: "linear-gradient(to top, black 0%, black 20%, transparent 60%)",
              WebkitMaskImage: "linear-gradient(to top, black 0%, black 20%, transparent 60%)",
            }}
          />

          <div className="relative z-10">
            <h3 className="text-lg font-semibold text-white mb-1 drop-shadow-sm line-clamp-2">{product.name}</h3>
            <p className="text-sm text-white/85 mb-2 drop-shadow-sm">Ready to ship</p>
            <div className="flex items-center justify-between gap-4">
              <span className="text-xl font-bold text-white drop-shadow-sm">{product.price}</span>
              <button
                type="button"
                className="rounded-full bg-white/90 text-neutral-900 px-4 py-2 text-xs font-semibold hover:bg-white transition-colors"
              >
                Add to cart
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <section id="shop" className="py-20 lg:py-32">
      <div className="container-custom">
        <Reveal>
          <div className="text-center mb-12">
            <h2 className="font-display text-neutral-900 mb-4 text-6xl font-semibold tracking-tight">Shop</h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto leading-relaxed">
              Browse the full collection. Every piece is made to live beautifully for years.
            </p>
          </div>
        </Reveal>

        <div className="max-w-xl mx-auto mb-10">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products"
              className="w-full pl-11 pr-4 py-3 rounded-full border border-neutral-200 bg-white/70 backdrop-blur-sm text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-900/20"
            />
          </div>
          <div className="mt-3 text-sm text-neutral-500 text-center">{filtered.length} items</div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {visible.map((product) => (
            <ShopCard key={product.id} product={product} />
          ))}
        </div>

        {hasMore && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => Math.min(filtered.length, c + 8))}
              className="rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-medium text-neutral-900 hover:bg-neutral-50 transition-colors"
            >
              Load more
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

