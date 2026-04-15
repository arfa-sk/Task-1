"use client"

import { useEffect } from "react"
import { useSearchParams } from "next/navigation"

export function ScrollToSection() {
  const params = useSearchParams()

  useEffect(() => {
    const section = params.get("section")
    if (!section) return

    // Wait a tick so sections are in the DOM.
    const t = window.setTimeout(() => {
      const el = document.getElementById(section)
      if (!el) return
      el.scrollIntoView({ behavior: "smooth", block: "start" })
    }, 0)

    return () => window.clearTimeout(t)
  }, [params])

  return null
}

