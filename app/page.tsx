"use client"
import { Suspense } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FeaturedProducts } from "@/components/featured-products"
import { MaterialsSection } from "@/components/materials-section"
import { NewsletterSection } from "@/components/newsletter-section"
import { Footer } from "@/components/footer"
import { ScrollToSection } from "@/components/scroll-to-section"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <Suspense fallback={null}>
        <ScrollToSection />
      </Suspense>
      <HeroSection />
      <FeaturedProducts />
      <MaterialsSection />
      <NewsletterSection />
      <Footer />
    </main>
  )
}
