import { useState } from 'react'
import { categoriesByType } from '../data/transactions.js'

const emptyForm = {
  description: '',
  amount: '',
  date: '',
  type: 'expense',
  category: '',
}

export default function TransactionForm({ onAdd }) {
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState(null)
  const [saved, setSaved] = useState(false)
  const hasDescriptionError = error?.field === 'description'
  const hasAmountError = error?.field === 'amount'

  function handleChange(event) {
    const { name, value } = event.target

    setForm((current) => {
      const next = { ...current, [name]: value }
      if (name === 'type') next.category = ''
      return next
    })

    if (error?.field === name) setError(null)
    setSaved(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const elements = event.currentTarget.elements
    const description = form.description.trim()
    const amount = form.amount.trim()

    if (!description) {
      setError({ field: 'description', message: 'Enter a description.' })
      elements.description.focus()
      return
    }

    // Join the dollar and cent digits before converting to a number.
    const [dollars, cents = ''] = amount.split('.')
    const amountCents = Number(dollars + cents.padEnd(2, '0'))
    const isDecimal = /^(?:\d+|\d*\.\d{1,2})$/.test(amount)

    if (!isDecimal || !Number.isSafeInteger(amountCents) || amountCents <= 0) {
      setError({ field: 'amount', message: 'Enter a positive amount with up to two decimal places.' })
      elements.amount.focus()
      return
    }

    onAdd({
      date: form.date,
      description,
      category: form.category,
      type: form.type,
      amountCents,
    })

    setForm(emptyForm)
    setError(null)
    setSaved(true)
  }

  return (
    <details className="transaction-entry">
      <summary>Add transaction</summary>
      <form className="transaction-form" aria-label="Add transaction" onSubmit={handleSubmit}>
        <p className="form-help form-intro">All fields are required.</p>
        <div className="transaction-fields">
          <div className="form-field description-field">
            <label htmlFor="transaction-description">Description</label>
            <input
              id="transaction-description"
              name="description"
              value={form.description}
              onChange={handleChange}
              maxLength={80}
              required
              aria-invalid={hasDescriptionError || undefined}
              aria-describedby={hasDescriptionError ? 'transaction-description-error' : undefined}
            />
            {hasDescriptionError && (
              <p className="form-error" id="transaction-description-error" role="alert">{error.message}</p>
            )}
          </div>
          <div className="form-field">
            <label htmlFor="transaction-amount">Amount (USD)</label>
            <input
              id="transaction-amount"
              name="amount"
              inputMode="decimal"
              value={form.amount}
              onChange={handleChange}
              required
              aria-invalid={hasAmountError || undefined}
              aria-describedby={hasAmountError ? 'transaction-amount-error' : 'transaction-amount-help'}
            />
            {hasAmountError ? (
              <p className="form-error" id="transaction-amount-error" role="alert">{error.message}</p>
            ) : (
              <p className="form-help" id="transaction-amount-help">Use up to two decimal places.</p>
            )}
          </div>
          <div className="form-field">
            <label htmlFor="transaction-date">Date</label>
            <input id="transaction-date" name="date" type="date" value={form.date} onChange={handleChange} max="9999-12-31" required />
          </div>
          <div className="form-field">
            <label htmlFor="transaction-type">Transaction type</label>
            <select id="transaction-type" name="type" value={form.type} onChange={handleChange} required>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="transaction-category">Category</label>
            <select id="transaction-category" name="category" value={form.category} onChange={handleChange} required>
              <option value="" disabled>Choose a category</option>
              {categoriesByType[form.type].map((category) => <option key={category}>{category}</option>)}
            </select>
          </div>
        </div>
        <div className="transaction-form-actions">
          <button type="submit">Save transaction</button>
          <span role="status">{saved && 'Transaction added.'}</span>
        </div>
      </form>
    </details>
  )
}
