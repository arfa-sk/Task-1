"use client"

import { Header } from "@/components/header"
import { DashboardListing } from "@/components/dashboard-listing"
import { Footer } from "@/components/footer"

export default function DashboardPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-16">
        <DashboardListing />
      </div>
      <Footer />
    </main>
  )
}

