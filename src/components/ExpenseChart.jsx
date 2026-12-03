import { Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { formatCurrency } from '../utils/format.js'

const categoryColors = {
  Housing: '#17664c',
  Groceries: '#458d6d',
  Transport: '#5e707c',
  Dining: '#8564a0',
  Utilities: '#486a99',
  Entertainment: '#9d652d',
  Shopping: '#8b5461',
}

export default function ExpenseChart({ categories }) {
  const slices = categories.map((entry) => ({
    ...entry,
    fill: categoryColors[entry.category] ?? '#536b61',
  }))

  return (
    <section className="chart-card" aria-labelledby="expense-chart-title">
      <h2 id="expense-chart-title">Expenses by category</h2>
      {slices.length === 0 ? (
        <p className="chart-empty">Add an expense to see your spending by category.</p>
      ) : (
        <div className="expense-chart-content">
          <div className="chart-plot" aria-hidden="true">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart accessibilityLayer={false}>
                <Pie
                  data={slices}
                  dataKey="amountCents"
                  nameKey="category"
                  innerRadius="58%"
                  outerRadius="88%"
                  isAnimationActive={false}
                />
                <Tooltip formatter={formatCurrency} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="expense-legend" role="list" aria-label="Expense category totals">
            {slices.map(({ category, amountCents, fill }) => (
              <li key={category}>
                <span className="category-swatch" style={{ backgroundColor: fill }} aria-hidden="true" />
                <span>{category}</span>
                <strong>{formatCurrency(amountCents)}</strong>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
