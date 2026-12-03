import { useRef, useState } from 'react'
import { categoriesByType } from '../data/transactions.js'
import { formatCurrency, formatDate } from '../utils/format.js'
import TransactionForm from './TransactionForm.jsx'

const categories = [...categoriesByType.income, ...categoriesByType.expense].sort()

export default function TransactionList({ transactions, onAdd, onDelete }) {
  const [typeFilter, setTypeFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const headingRef = useRef(null)

  const visibleTransactions = transactions.filter((transaction) => {
    const matchesType = typeFilter === 'all' || transaction.type === typeFilter
    const matchesCategory = categoryFilter === 'all' || transaction.category === categoryFilter
    return matchesType && matchesCategory
  })

  // The filtered array is a copy. ISO dates sort correctly as strings.
  visibleTransactions.sort((first, second) => second.date.localeCompare(first.date))

  function confirmDelete(transaction, button) {
    if (!window.confirm(`Delete "${transaction.description}"?`)) return

    // Keep keyboard focus near the deleted row, or focus the heading when no rows remain.
    const row = button.closest('tr')
    const nearbyRow = row.nextElementSibling ?? row.previousElementSibling
    const nextFocus = nearbyRow?.querySelector('button') ?? headingRef.current
    nextFocus.focus()
    onDelete(transaction.id)
  }

  return (
    <section className="transactions" id="transactions" aria-labelledby="transactions-title" tabIndex={-1}>
      <div className="transactions-header">
        <div>
          <h2 id="transactions-title" ref={headingRef} tabIndex={-1}>Transactions</h2>
          <p role="status">Showing {visibleTransactions.length} of {transactions.length} transactions</p>
        </div>
        <div className="transaction-filters" role="group" aria-label="Transaction filters">
          <label>
            Filter by type
            <select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)}>
              <option value="all">All types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </label>
          <label>
            Filter by category
            <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
              <option value="all">All categories</option>
              {categories.map((category) => <option key={category} value={category}>{category}</option>)}
            </select>
          </label>
        </div>
      </div>

      <TransactionForm onAdd={onAdd} />

      {visibleTransactions.length === 0 ? (
        <p className="transactions-empty">
          {transactions.length === 0 ? 'No transactions yet.' : 'No transactions match your filters.'}
        </p>
      ) : (
        <>
          <p className="table-scroll-hint">Scroll horizontally to see all columns.</p>
          <div className="table-scroll" role="region" aria-label="Transaction table" tabIndex={0}>
            <table className="transactions-table">
              <caption className="visually-hidden">Transactions, newest first</caption>
              <thead>
                <tr>
                  <th scope="col">Date</th>
                  <th scope="col">Description</th>
                  <th scope="col">Category</th>
                  <th scope="col">Type</th>
                  <th scope="col" className="amount">Amount</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visibleTransactions.map((transaction) => {
                  const isIncome = transaction.type === 'income'
                  const signedAmount = isIncome ? transaction.amountCents : -transaction.amountCents

                  return (
                    <tr key={transaction.id}>
                      <td className="transaction-date">
                        <time dateTime={transaction.date}>{formatDate(transaction.date)}</time>
                      </td>
                      <th scope="row">{transaction.description}</th>
                      <td>{transaction.category}</td>
                      <td>{isIncome ? 'Income' : 'Expense'}</td>
                      <td className={isIncome ? 'amount amount-income' : 'amount'}>
                        {formatCurrency(signedAmount)}
                      </td>
                      <td>
                        <button
                          className="delete-transaction"
                          type="button"
                          aria-label={`Delete ${transaction.description} on ${formatDate(transaction.date)}`}
                          onClick={(event) => confirmDelete(transaction, event.currentTarget)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  )
}
