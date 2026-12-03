import { categoriesByType } from '../data/transactions.js'

// Keep the original key so existing transactions carry over after the rename.
const storageKey = 'finsight.transactions.v1'

function isValidTransaction(transaction) {
  if (!transaction || typeof transaction !== 'object') return false

  const { id, date, description, category, type, amountCents } = transaction
  if (type !== 'income' && type !== 'expense') return false
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false

  const parsedDate = new Date(date)
  return (
    typeof id === 'string' && id.length > 0 &&
    typeof description === 'string' && description.trim().length > 0 &&
    categoriesByType[type].includes(category) &&
    Number.isSafeInteger(amountCents) && amountCents > 0 &&
    !Number.isNaN(parsedDate.getTime()) &&
    parsedDate.toISOString().slice(0, 10) === date
  )
}

export function loadTransactions() {
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved === null) return null

    const transactions = JSON.parse(saved)
    if (!Array.isArray(transactions) || !transactions.every(isValidTransaction)) return null

    const ids = new Set(transactions.map((transaction) => transaction.id))
    return ids.size === transactions.length ? transactions : null
  } catch {
    return null
  }
}

export function saveTransactions(transactions) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(transactions))
    return true
  } catch {
    return false
  }
}
