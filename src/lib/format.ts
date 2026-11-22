const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
})

export function formatINR(amount: number): string {
  return inr.format(Math.round(amount))
}

export function freeShippingThreshold(): number {
  return 2000
}

export function shippingFee(subtotal: number): number {
  if (subtotal <= 0) return 0
  return subtotal >= freeShippingThreshold() ? 0 : 99
}
