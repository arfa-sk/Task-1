"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Menu, Home as HomeIcon, Info, ShoppingBag } from "lucide-react"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetClose } from "@/components/ui/sheet"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const isLightPage = pathname === "/dashboard"
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        "backdrop-blur-md border-b border-white/[0.02]",
        isLightPage ? "bg-white/70 border-neutral-200/60" : "bg-white/[0.02]",
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      <div className="mx-auto max-w-[1320px] px-3 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between h-12 lg:h-16">
          {/* Logo */}
          <motion.div className="flex items-center gap-8 flex-shrink-0" whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
            <Link
              href="/"
              className={cn(
                "font-display text-xl lg:text-2xl font-semibold tracking-[0.18em] transition-colors",
                isScrolled || isLightPage ? "text-neutral-900 hover:text-neutral-700" : "text-white hover:text-white/80",
              )}
              aria-label="LuxeSofa Home"
            >
              LuxeSofa
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              {[
                { label: "Home", href: "/" },
                { label: "Shop", href: "/dashboard" },
                { label: "About", href: "/?section=pistachio" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "text-sm font-medium tracking-wide transition-colors",
                    isScrolled || isLightPage
                      ? "text-neutral-700 hover:text-neutral-900"
                      : "text-white/85 hover:text-white",
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </motion.div>

          {/* Mobile menu */}
          <div className="md:hidden -mr-3">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className={cn(
                  "h-11 w-11 flex items-center justify-center transition-colors",
                  isLightPage ? "text-neutral-900" : "text-white",
                )}
                aria-label="Open menu"
              >
                <Menu size={18} />
              </button>

              <SheetContent side="left" className="w-3/4 sm:max-w-sm">
                <SheetHeader>
                  <SheetTitle className="font-display tracking-[0.18em]">LuxeSofa</SheetTitle>
                </SheetHeader>

                <div className="px-4 pb-6 space-y-2">
                  <SheetClose asChild>
                    <Link
                      href="/"
                      className="flex items-center gap-3 rounded-xl px-3 py-3 hover:bg-neutral-50 transition-colors"
                    >
                      <HomeIcon size={18} />
                      <span className="font-medium">Home</span>
                    </Link>
                  </SheetClose>

                  <SheetClose asChild>
                    <Link
                      href="/dashboard"
                      className="flex items-center gap-3 rounded-xl px-3 py-3 hover:bg-neutral-50 transition-colors"
                    >
                      <ShoppingBag size={18} />
                      <span className="font-medium">Shop</span>
                    </Link>
                  </SheetClose>

                  <SheetClose asChild>
                    <Link
                      href="/?section=pistachio"
                      className="flex items-center gap-3 rounded-xl px-3 py-3 hover:bg-neutral-50 transition-colors"
                    >
                      <Info size={18} />
                      <span className="font-medium">About</span>
                    </Link>
                  </SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.header>
  )
}
