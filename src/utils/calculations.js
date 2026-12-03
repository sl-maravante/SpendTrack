export function calculateSummary(transactions) {
  let totalIncomeCents = 0
  let totalExpenseCents = 0

  for (const transaction of transactions) {
    if (transaction.type === 'income') {
      totalIncomeCents += transaction.amountCents
    } else if (transaction.type === 'expense') {
      totalExpenseCents += transaction.amountCents
    }
  }

  const availableBalanceCents = totalIncomeCents - totalExpenseCents

  // With no income, a savings rate is undefined. Zero is a valid rate when income equals expenses.
  const savingsRate = totalIncomeCents === 0 ? null : availableBalanceCents / totalIncomeCents

  return { totalIncomeCents, totalExpenseCents, availableBalanceCents, savingsRate }
}

export function calculateMonthlyTotals(transactions) {
  const totals = new Map()

  for (const transaction of transactions) {
    // Keep the year in the key so the same month in different years stays separate.
    const month = transaction.date.slice(0, 7)
    if (!totals.has(month)) {
      totals.set(month, { month, incomeCents: 0, expenseCents: 0 })
    }

    const monthTotals = totals.get(month)
    if (transaction.type === 'income') {
      monthTotals.incomeCents += transaction.amountCents
    } else if (transaction.type === 'expense') {
      monthTotals.expenseCents += transaction.amountCents
    }
  }

  return [...totals.values()].sort((first, second) => first.month.localeCompare(second.month))
}

export function calculateExpensesByCategory(transactions) {
  const totals = new Map()

  for (const transaction of transactions) {
    if (transaction.type !== 'expense') continue

    const previousAmount = totals.get(transaction.category) ?? 0
    totals.set(transaction.category, previousAmount + transaction.amountCents)
  }

  return [...totals]
    .map(([category, amountCents]) => ({ category, amountCents }))
    .sort((first, second) => second.amountCents - first.amountCents)
}
