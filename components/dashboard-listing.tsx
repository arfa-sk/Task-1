"use client"

import { useEffect, useMemo, useState } from "react"
import { ArrowUpDown, RefreshCw, Search, ShoppingBag, SlidersHorizontal } from "lucide-react"
import {
  DashboardProductCard,
  DashboardProductCardSkeleton,
  type DashboardProduct,
} from "./dashboard-product-card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import Image from "next/image"
import { useCart } from "@/components/cart-context"

type Status = "idle" | "loading" | "success" | "error"
type SortKey = "name_asc" | "name_desc" | "price_asc" | "price_desc"
type FeedKey = "recommended" | "popular"

async function fetchDashboardProducts(signal?: AbortSignal): Promise<DashboardProduct[]> {
  const res = await fetch("/api/products", { signal })
  if (!res.ok) throw new Error(`Request failed (${res.status})`)
  const json = (await res.json()) as { items?: DashboardProduct[] }
  if (!json?.items || !Array.isArray(json.items)) throw new Error("Unexpected response")
  return json.items
}

function categoryFromName(name: string) {
  const s = name.toLowerCase()
  if (s.includes("chair")) return "Chairs"
  if (s.includes("sofa")) return "Sofas"
  if (s.includes("loveseat")) return "Loveseats"
  if (s.includes("table")) return "Tables"
  if (s.includes("shelving")) return "Storage"
  if (s.includes("bench")) return "Benches"
  return "All"
}

export function DashboardListing() {
  const cart = useCart()
  const [query, setQuery] = useState("")
  const [debouncedQuery, setDebouncedQuery] = useState("")
  const [sortKey, setSortKey] = useState<SortKey>("price_asc")
  const [feedKey, setFeedKey] = useState<FeedKey>("recommended")
  const [category, setCategory] = useState<string>("All")
  const [filtersOpen, setFiltersOpen] = useState(false)
  const pageSize = 8
  const [page, setPage] = useState(1)
  const [status, setStatus] = useState<Status>("idle")
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [items, setItems] = useState<DashboardProduct[]>([])
  const [reloadTick, setReloadTick] = useState(0)
  const [selected, setSelected] = useState<DashboardProduct | null>(null)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query), 250)
    return () => clearTimeout(t)
  }, [query])

  useEffect(() => {
    const ac = new AbortController()
    setStatus("loading")
    setErrorMessage(null)
    fetchDashboardProducts(ac.signal)
      .then((data) => {
        setItems(data)
        setStatus("success")
      })
      .catch((err: any) => {
        if (err?.name === "AbortError") return
        setStatus("error")
        setErrorMessage(err?.message ? String(err.message) : "Something went wrong.")
      })
    return () => ac.abort()
  }, [reloadTick])

  useEffect(() => {
    setPage(1)
  }, [debouncedQuery, sortKey, category, feedKey])

  const categories = useMemo(() => {
    const set = new Set<string>(["All"])
    for (const p of items) set.add(categoryFromName(p.name))
    return Array.from(set).filter((c) => c !== "All").sort()
  }, [items])

  const filtered = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase()
    let arr = items
    if (category !== "All") {
      arr = arr.filter((p) => categoryFromName(p.name) === category)
    }
    if (!q) return arr
    return arr.filter((p) => p.name.toLowerCase().includes(q))
  }, [debouncedQuery, items, category])

  const sorted = useMemo(() => {
    const arr = [...filtered]
    const effectiveSortKey: SortKey = feedKey === "popular" ? "price_desc" : sortKey
    switch (effectiveSortKey) {
      case "name_asc":
        arr.sort((a, b) => a.name.localeCompare(b.name))
        break
      case "name_desc":
        arr.sort((a, b) => b.name.localeCompare(a.name))
        break
      case "price_asc":
        arr.sort((a, b) => a.price - b.price)
        break
      case "price_desc":
        arr.sort((a, b) => b.price - a.price)
        break
    }
    return arr
  }, [filtered, sortKey, feedKey])

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const startIdx = (safePage - 1) * pageSize
  const endIdx = Math.min(sorted.length, startIdx + pageSize)
  const visible = useMemo(() => sorted.slice(startIdx, endIdx), [sorted, startIdx, endIdx])

  const pageNumbers = useMemo(() => {
    const maxButtons = 5
    const half = Math.floor(maxButtons / 2)
    let start = Math.max(1, safePage - half)
    let end = Math.min(totalPages, start + maxButtons - 1)
    start = Math.max(1, end - maxButtons + 1)
    const nums: number[] = []
    for (let p = start; p <= end; p++) nums.push(p)
    return nums
  }, [safePage, totalPages])

  return (
    <section className="py-6 lg:py-10">
      <div className="container-custom">
        {/* Header hero background */}
        <div
          className="-mx-6 sm:mx-0 relative overflow-hidden rounded-2xl sm:rounded-3xl border border-neutral-200 mb-6 lg:mb-10"
          style={{
            backgroundImage: "url(/footer.png)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-white/55" aria-hidden="true" />
          <div className="relative p-5 sm:p-10 lg:p-12">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="font-display text-neutral-900 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight">
                  Discover
                </h1>
                <p className="mt-2 text-base sm:text-lg text-neutral-700 max-w-xl leading-relaxed">
                  Curated pieces from LuxeSofa — ready to ship.
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  className="h-11 w-11 rounded-full bg-white/80 backdrop-blur-md border border-white/40 flex items-center justify-center text-neutral-900 hover:bg-white transition-colors"
                  title="Cart"
                >
                  <div className="relative">
                    <ShoppingBag size={18} />
                    {cart.count > 0 && (
                      <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-neutral-900 text-white text-[10px] font-semibold leading-[18px] text-center">
                        {cart.count > 9 ? "9+" : cart.count}
                      </span>
                    )}
                  </div>
                </button>
              </div>
            </div>

            {/* Feed badges */}
            <div className="mt-6 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFeedKey("recommended")}
                className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                  feedKey === "recommended"
                    ? "bg-neutral-900 text-white border-neutral-900"
                    : "bg-white/70 text-neutral-800 border-white/40 hover:bg-white"
                }`}
              >
                Recommended
              </button>
              <button
                type="button"
                onClick={() => setFeedKey("popular")}
                className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                  feedKey === "popular"
                    ? "bg-neutral-900 text-white border-neutral-900"
                    : "bg-white/70 text-neutral-800 border-white/40 hover:bg-white"
                }`}
              >
                Popular
              </button>
            </div>

            {/* Search + sort row */}
            <div className="mt-5 flex items-center gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={18} />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products"
                  className="w-full pl-11 pr-4 py-3 rounded-full border border-white/40 bg-white/70 backdrop-blur-md text-neutral-900 placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-neutral-900/20"
                />
              </div>

              <div className="hidden md:block relative">
                <ArrowUpDown className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={18} />
                <select
                  value={sortKey}
                  onChange={(e) => setSortKey(e.target.value as SortKey)}
                  className="appearance-none w-full pl-11 pr-10 py-3 rounded-full border border-white/40 bg-white/70 backdrop-blur-md text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900/20"
                  disabled={feedKey === "popular"}
                >
                  <option value="price_asc">Price (Low–High)</option>
                  <option value="price_desc">Price (High–Low)</option>
                  <option value="name_asc">Name (A–Z)</option>
                  <option value="name_desc">Name (Z–A)</option>
                </select>
              </div>

              <button
                type="button"
                onClick={() => setFiltersOpen((v) => !v)}
                className="md:hidden h-12 w-12 rounded-full bg-white/80 backdrop-blur-md border border-white/40 flex items-center justify-center text-neutral-900 hover:bg-white transition-colors"
                title="Filters"
              >
                <SlidersHorizontal size={18} />
              </button>

              {status === "error" && (
                <button
                  type="button"
                  onClick={() => setReloadTick((t) => t + 1)}
                  className="h-12 w-12 rounded-full bg-white/80 backdrop-blur-md border border-white/40 flex items-center justify-center text-neutral-900 hover:bg-white transition-colors"
                  title="Retry"
                >
                  <RefreshCw size={18} />
                </button>
              )}
            </div>

            {filtersOpen && (
              <div className="mt-3 rounded-2xl border border-white/40 bg-white/70 backdrop-blur-md p-4 md:hidden">
                <div className="text-xs font-medium text-neutral-600 mb-2">Sort</div>
                <div className="relative">
                  <ArrowUpDown className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" size={18} />
                  <select
                    value={sortKey}
                    onChange={(e) => setSortKey(e.target.value as SortKey)}
                    className="appearance-none w-full pl-11 pr-10 py-3 rounded-full border border-neutral-200 bg-white text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900/20"
                    disabled={feedKey === "popular"}
                  >
                    <option value="price_asc">Price (Low–High)</option>
                    <option value="price_desc">Price (High–Low)</option>
                    <option value="name_asc">Name (A–Z)</option>
                    <option value="name_desc">Name (Z–A)</option>
                  </select>
                </div>
                {feedKey === "popular" && (
                  <div className="mt-2 text-xs text-neutral-600">Popular is automatically sorted by highest price.</div>
                )}
              </div>
            )}

            <div className="mt-4 text-sm text-neutral-700">
              {status === "loading" ? "Loading…" : `Showing ${sorted.length ? startIdx + 1 : 0}–${endIdx} of ${sorted.length}`}
            </div>
          </div>
        </div>

        {/* Category chips */}
        <div className="-mx-6 px-4 sm:px-6 mb-6 overflow-x-auto hide-scrollbar">
          <div className="flex items-center justify-center gap-2 min-w-full">
            {["All", ...categories].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                  category === c
                    ? "bg-neutral-900 text-white border-neutral-900"
                    : "bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {status === "error" ? (
          <div className="max-w-2xl mx-auto rounded-2xl border border-neutral-200 bg-white p-8 text-center">
            <p className="text-neutral-900 font-semibold mb-2">Couldn’t load items</p>
            <p className="text-neutral-600 mb-6">{errorMessage ?? "Please try again."}</p>
            <button
              type="button"
              onClick={() => setReloadTick((t) => t + 1)}
              className="rounded-full bg-neutral-900 text-white px-6 py-3 text-sm font-medium hover:bg-neutral-800 transition-colors"
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            <div className="-mx-6 px-3 sm:mx-0 sm:px-0">
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-6 lg:gap-8">
                {status === "loading"
                  ? Array.from({ length: 8 }).map((_, i) => <DashboardProductCardSkeleton key={i} />)
                  : visible.map((product) => (
                      <div
                        key={product.id}
                        role="button"
                        tabIndex={0}
                        className="text-left cursor-pointer"
                        onClick={() => {
                          setSelected(product)
                          setIsOpen(true)
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault()
                            setSelected(product)
                            setIsOpen(true)
                          }
                        }}
                      >
                        <DashboardProductCard product={product} />
                      </div>
                    ))}
              </div>
            </div>

            {status === "success" && totalPages > 1 && (
              <div className="mt-10 flex justify-center">
                <nav className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={safePage <= 1}
                    className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-900 hover:bg-neutral-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Prev
                  </button>

                  {pageNumbers[0] > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => setPage(1)}
                        className="h-10 w-10 rounded-full border border-neutral-300 bg-white text-sm font-medium text-neutral-900 hover:bg-neutral-50 transition-colors"
                      >
                        1
                      </button>
                      <span className="px-1 text-neutral-400">…</span>
                    </>
                  )}

                  {pageNumbers.map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setPage(n)}
                      className={`h-10 w-10 rounded-full border text-sm font-medium transition-colors ${
                        n === safePage
                          ? "border-neutral-900 bg-neutral-900 text-white"
                          : "border-neutral-300 bg-white text-neutral-900 hover:bg-neutral-50"
                      }`}
                    >
                      {n}
                    </button>
                  ))}

                  {pageNumbers[pageNumbers.length - 1] < totalPages && (
                    <>
                      <span className="px-1 text-neutral-400">…</span>
                      <button
                        type="button"
                        onClick={() => setPage(totalPages)}
                        className="h-10 w-10 rounded-full border border-neutral-300 bg-white text-sm font-medium text-neutral-900 hover:bg-neutral-50 transition-colors"
                      >
                        {totalPages}
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={safePage >= totalPages}
                    className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-900 hover:bg-neutral-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </nav>
              </div>
            )}
          </>
        )}

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogContent className="max-w-[calc(100%-2rem)] sm:max-w-2xl p-0 overflow-hidden rounded-2xl">
            {selected && (
              <div className="grid grid-cols-1 sm:grid-cols-2">
                <div className="relative aspect-square sm:aspect-auto sm:h-full">
                  <Image src={selected.image} alt={selected.name} fill className="object-cover" sizes="600px" />
                </div>
                <div className="p-6 sm:p-8">
                  <DialogHeader>
                    <DialogTitle className="font-display text-2xl sm:text-3xl">{selected.name}</DialogTitle>
                    <DialogDescription className="text-neutral-600">
                      {selected.description ??
                        "A signature piece from the LuxeSofa collection—crafted with premium materials and designed to elevate modern spaces."}
                    </DialogDescription>
                  </DialogHeader>

                  <div className="mt-6 flex items-center justify-between gap-4">
                    <div className="text-2xl font-semibold text-neutral-900">
                      {new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(selected.price)}
                    </div>
                    <button
                      type="button"
                      className="rounded-full bg-neutral-900 text-white px-6 py-3 text-sm font-medium hover:bg-neutral-800 transition-colors"
                      onClick={() => {
                        cart.addItem(
                          { id: selected.id, name: selected.name, image: selected.image, price: selected.price },
                          1,
                        )
                        setIsOpen(false)
                      }}
                    >
                      Add to cart
                    </button>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}

