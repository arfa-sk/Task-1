"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ProductCard } from "./product-card"
import { QuickLookModal } from "./quick-look-modal"
import { Reveal } from "./reveal"

const featuredProducts = [
  {
    id: "4",
    name: "Verde Modular Chair",
    price: "€4,890",
    image: "/green-velvet-modular-chair.png",
    badge: "New" as const,
    materials: ["Copper Frame", "Premium Velvet"],
    swatches: [
      { name: "Forest Green", color: "#355E3B" },
      { name: "Sage Green", color: "#9CAF88" },
      { name: "Copper", color: "#B87333" },
    ],
    quickLookImages: [
      "/green-velvet-modular-chair.png",
      "/modern-oak-lounge-chair-side.png",
      "/modern-oak-lounge-chair-detail.png",
    ],
    dimensions: "W: 180cm × D: 90cm × H: 75cm",
  },
  {
    id: "7",
    name: "Terracotta Cloud Chair",
    price: "€5,250",
    image: "/terracotta-cloud-chair.png",
    badge: "New" as const,
    materials: ["Copper Frame", "Terracotta Velvet"],
    swatches: [
      { name: "Terracotta", color: "#E2725B" },
      { name: "Burnt Orange", color: "#CC5500" },
      { name: "Copper", color: "#B87333" },
    ],
    quickLookImages: [
      "/terracotta-cloud-chair.png",
      "/martian-red-interior.png",
      "/distressed-artistic-chair.png",
    ],
    dimensions: "W: 95cm × D: 85cm × H: 80cm",
  },
  {
    id: "8",
    name: "Sage Copper Lounge",
    price: "€4,675",
    image: "/sage-copper-lounge-chair.png",
    badge: "Limited" as const,
    materials: ["Copper Frame", "Sage Velvet"],
    swatches: [
      { name: "Sage Green", color: "#9CAF88" },
      { name: "Forest Green", color: "#355E3B" },
      { name: "Copper", color: "#B87333" },
    ],
    quickLookImages: [
      "/sage-copper-lounge-chair.png",
      "/lunar-gray-interior.png",
      "/minimalist-furniture-showroom.png",
    ],
    dimensions: "W: 85cm × D: 90cm × H: 75cm",
  },
  {
    id: "3",
    name: "Cloud White Sofa",
    price: "€4,568",
    image: "/cloud-white-sofa.png",
    materials: ["Solid Oak Base", "Bouclé Blend"],
    swatches: [
      { name: "Cloud", color: "#F2EFEA" },
      { name: "Sand", color: "#D8CFC2" },
      { name: "Ash", color: "#B9B2AA" },
    ],
    quickLookImages: ["/cloud-white-sofa.png", "/minimalist-furniture-showroom.png", "/modern-armchair-pillows.png"],
    dimensions: "W: 210cm × D: 98cm × H: 78cm",
  },
]

export function FeaturedProducts() {
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleQuickLook = (product: any) => {
    setSelectedProduct(product)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedProduct(null)
  }

  return (
    <section className="py-20 lg:py-32" id="featured-products">
      <div className="container-custom">
        <Reveal>
          <div className="text-left mb-16">
            <h2 className="font-display text-4xl text-neutral-900 mb-4 lg:text-6xl font-semibold tracking-tight">
              Featured <span className="italic font-light">Collection</span>
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl">
              Discover our most beloved pieces, each crafted with meticulous attention to detail and timeless design
              principles.
            </p>
          </div>
        </Reveal>

        <div className="relative overflow-hidden">
          <div className="flex gap-8 w-max ls-marquee">
            {[...featuredProducts, ...featuredProducts].map((product, idx) => (
              <div key={`${product.id}-${idx}`} className="w-[320px] sm:w-[360px] flex-shrink-0">
                <ProductCard product={product} onQuickLook={handleQuickLook} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <QuickLookModal product={selectedProduct} isOpen={isModalOpen} onClose={closeModal} />
    </section>
  )
}
