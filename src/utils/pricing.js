const rupeeFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
})

export function formatCurrency(value) {
  return rupeeFormatter.format(value)
}

export function calculateOrderTotals({ selectedCoupon, walletApplied }) {
  const planPrice = 4999
  const tax = 1079.64
  const walletBalance = 500
  const subtotal = planPrice
  const discount = selectedCoupon === 'WELCOME20' ? 0 : 0
  const walletCredit = walletApplied ? walletBalance : 0
  const totalDue = Math.max(subtotal + tax - discount - walletCredit, 0)

  return {
    planPrice,
    subtotal,
    tax,
    discount,
    walletCredit,
    walletBalance,
    totalDue,
  }
}
