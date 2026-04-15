"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export type DashboardProduct = {
  id: string
  name: string
  image: string
  price: number
  description?: string
}

function formatEur(amount: number) {
  try {
    return new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(amount)
  } catch {
    return `€${amount.toFixed(2)}`
  }
}

export function DashboardProductCard({ product }: { product: DashboardProduct }) {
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

      {/* Bottom Blur Overlay (original desktop card) */}
      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
        {/* Mobile fallback (no CSS masking reliance) */}
        <div className="sm:hidden absolute inset-0 bg-gradient-to-t from-black/70 via-black/35 to-transparent" aria-hidden="true" />

        {/* Desktop/tablet effect */}
        <div
          className="hidden sm:block absolute inset-0 backdrop-blur-sm"
          style={{
            maskImage: "linear-gradient(to top, black 0%, black 60%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to top, black 0%, black 60%, transparent 100%)",
          }}
        />
        <div
          className="hidden sm:block absolute inset-0 backdrop-blur-md"
          style={{
            maskImage: "linear-gradient(to top, black 0%, black 40%, transparent 80%)",
            WebkitMaskImage: "linear-gradient(to top, black 0%, black 40%, transparent 80%)",
          }}
        />
        <div
          className="hidden sm:block absolute inset-0 backdrop-blur-lg"
          style={{
            maskImage: "linear-gradient(to top, black 0%, black 20%, transparent 60%)",
            WebkitMaskImage: "linear-gradient(to top, black 0%, black 20%, transparent 60%)",
          }}
        />

        <div className="relative z-10">
          <h3 className="text-sm sm:text-lg font-semibold text-white mb-0.5 sm:mb-1 drop-shadow-sm line-clamp-1 sm:line-clamp-2">
            {product.name}
          </h3>
          <p className="hidden sm:block text-sm text-white/85 mb-2 drop-shadow-sm">Ready to ship</p>
          <div className="flex items-center justify-between gap-4">
            <span className="text-base sm:text-xl font-bold text-white drop-shadow-sm">{formatEur(product.price)}</span>
            <button
              type="button"
              className="hidden sm:inline-flex rounded-full bg-white/90 text-neutral-900 px-4 py-2 text-xs font-semibold hover:bg-white transition-colors"
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function DashboardProductCardSkeleton() {
  return (
    <div
      className="relative overflow-hidden bg-neutral-200/60 animate-pulse"
      style={{
        borderRadius: "24px",
        aspectRatio: "25/28",
        boxShadow: "rgba(0, 0, 0, 0.06) 0px 10px 50px",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-200/40 to-neutral-300/70" />
      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
        <div className="h-4 w-3/4 bg-neutral-100/70 rounded mb-2" />
        <div className="h-3 w-1/3 bg-neutral-100/60 rounded mb-3" />
        <div className="flex items-center justify-between gap-4">
          <div className="h-5 w-20 bg-neutral-100/70 rounded" />
          <div className="h-8 w-24 bg-neutral-100/70 rounded-full" />
        </div>
      </div>
    </div>
  )
}

