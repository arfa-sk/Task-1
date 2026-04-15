export type FakeStoreApiProduct = {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating?: { rate: number; count: number }
}

export type ApiProduct = {
  id: string
  name: string
  image: string
  price: number
}

export class ApiError extends Error {
  status?: number
  constructor(message: string, status?: number) {
    super(message)
    this.name = "ApiError"
    this.status = status
  }
}

export async function fetchFakeStoreProducts(signal?: AbortSignal): Promise<ApiProduct[]> {
  const res = await fetch("https://fakestoreapi.com/products", { signal })
  if (!res.ok) {
    throw new ApiError(`Failed to fetch products (${res.status})`, res.status)
  }

  const data = (await res.json()) as unknown
  if (!Array.isArray(data)) {
    throw new ApiError("Unexpected API response shape")
  }

  return (data as FakeStoreApiProduct[])
    .filter((p) => p && typeof p.id === "number" && typeof p.title === "string")
    .map((p) => ({
      id: String(p.id),
      name: p.title,
      image: p.image,
      price: Number(p.price),
    }))
}

