"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface ProductCardProps {
  product: {
    id: string
    name: string
    price: string
    image: string
    badge?: "New" | "Back in stock" | "Limited"
    materials: string[]
    swatches: { name: string; color: string }[]
    quickLookImages: string[]
    dimensions: string
  }
  onQuickLook: (product: any) => void
}

export function ProductCard({ product, onQuickLook }: ProductCardProps) {
  return (
    <motion.div
      className="group relative flex flex-col overflow-hidden rounded-[32px] sm:rounded-[40px] bg-neutral-100"
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {/* Badge */}
      {product.badge && (
        <div className="absolute top-4 left-4 z-20">
          <span
            className={cn(
              "px-3 py-1 text-[10px] font-medium rounded-full backdrop-blur-md",
              product.badge === "New" && "bg-green-500/90 text-white",
              product.badge === "Back in stock" && "bg-blue-500/90 text-white",
              product.badge === "Limited" && "bg-amber-500/90 text-white",
            )}
          >
            {product.badge}
          </span>
        </div>
      )}

      {/* Image Section */}
      <div className="relative aspect-[3/4] w-full overflow-hidden">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Glass Footer Overlay (restored look) */}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 lg:p-7">
          {/* Mobile fallback */}
          <div className="sm:hidden absolute inset-0 bg-black/20 backdrop-blur-md" aria-hidden="true" />
          <div className="sm:hidden absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" aria-hidden="true" />

          {/* Desktop/tablet multi-layer blur */}
          <div
            className="hidden sm:block absolute inset-0 backdrop-blur-sm bg-black/15"
            style={{
              maskImage: "linear-gradient(to top, black 0%, black 60%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to top, black 0%, black 60%, transparent 100%)",
            }}
            aria-hidden="true"
          />
          <div
            className="hidden sm:block absolute inset-0 backdrop-blur-md bg-black/10"
            style={{
              maskImage: "linear-gradient(to top, black 0%, black 40%, transparent 80%)",
              WebkitMaskImage: "linear-gradient(to top, black 0%, black 40%, transparent 80%)",
            }}
            aria-hidden="true"
          />
          <div
            className="hidden sm:block absolute inset-0 backdrop-blur-lg bg-black/10"
            style={{
              maskImage: "linear-gradient(to top, black 0%, black 20%, transparent 60%)",
              WebkitMaskImage: "linear-gradient(to top, black 0%, black 20%, transparent 60%)",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10">
            <h3 className="text-base sm:text-lg font-semibold text-white leading-tight drop-shadow-sm">
              {product.name}
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-white/85 drop-shadow-sm">
              {product.materials?.slice(0, 2).join(", ")}
            </p>
            <div className="mt-2 text-lg sm:text-xl font-bold text-white drop-shadow-sm">{product.price}</div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
