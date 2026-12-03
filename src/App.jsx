import { useEffect, useState } from 'react'
import ExpenseChart from './components/ExpenseChart.jsx'
import Header from './components/Header.jsx'
import IncomeExpenseChart from './components/IncomeExpenseChart.jsx'
import SummaryCard from './components/SummaryCard.jsx'
import TransactionList from './components/TransactionList.jsx'
import { sampleTransactions } from './data/transactions.js'
import { calculateExpensesByCategory, calculateMonthlyTotals, calculateSummary } from './utils/calculations.js'
import { formatCurrency, formatPercent } from './utils/format.js'
import { loadTransactions, saveTransactions } from './utils/transactionStorage.js'
import './App.css'

export default function App() {
  const [transactions, setTransactions] = useState(() => loadTransactions() ?? sampleTransactions)
  const [saveFailed, setSaveFailed] = useState(false)

  useEffect(() => {
    // The sample list is available from the app. Save it once a user makes a change.
    if (transactions === sampleTransactions) return

    const saved = saveTransactions(transactions)
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Report the result of the browser storage write.
    setSaveFailed(!saved)
  }, [transactions])

  const { totalIncomeCents, totalExpenseCents, availableBalanceCents, savingsRate } =
    calculateSummary(transactions)

  let savingsRateValue = 'Unavailable'
  let savingsRateDetail = 'Requires recorded income'

  if (savingsRate !== null) {
    savingsRateValue = formatPercent(savingsRate)
    savingsRateDetail = 'Share of income saved'
  }

  function addTransaction(draft) {
    const transaction = { ...draft, id: crypto.randomUUID() }
    setTransactions((current) => [...current, transaction])
  }

  function deleteTransaction(id) {
    setTransactions((current) => current.filter((transaction) => transaction.id !== id))
  }

  return (
    <>
      <a className="skip-link" href="#overview">Skip to main content</a>
      <Header />
      <main className="container dashboard" id="overview" tabIndex={-1}>
        <div className="page-heading">
          <h1>Financial overview</h1>
          <p>Simulated transactions in USD</p>
        </div>

        {saveFailed && (
          <p className="storage-warning" role="alert">
            Changes could not be saved in this browser and may be lost on refresh.
          </p>
        )}

        <dl className="summary-grid" aria-label="Financial summary">
          <SummaryCard
            label="Available balance"
            value={formatCurrency(availableBalanceCents)}
            detail="Income minus expenses"
            featured
          />
          <SummaryCard label="Total income" value={formatCurrency(totalIncomeCents)} />
          <SummaryCard label="Total expenses" value={formatCurrency(totalExpenseCents)} />
          <SummaryCard
            label="Savings rate"
            value={savingsRateValue}
            detail={savingsRateDetail}
          />
        </dl>

        <div className="chart-grid">
          <IncomeExpenseChart months={calculateMonthlyTotals(transactions)} />
          <ExpenseChart categories={calculateExpensesByCategory(transactions)} />
        </div>

        <TransactionList transactions={transactions} onAdd={addTransaction} onDelete={deleteTransaction} />
      </main>
    </>
  )
}
