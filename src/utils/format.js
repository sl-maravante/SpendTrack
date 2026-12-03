const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const percent = new Intl.NumberFormat('en-US', {
  style: 'percent',
  maximumFractionDigits: 2,
})
const transactionDate = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeZone: 'UTC',
})
const transactionMonth = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatCurrency(cents) {
  return currency.format(cents / 100)
}

export function formatPercent(rate) {
  return percent.format(rate)
}

export function formatDate(date) {
  return transactionDate.format(new Date(date))
}

export function formatMonth(month) {
  return transactionMonth.format(new Date(`${month}-01`))
}
