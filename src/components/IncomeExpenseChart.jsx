import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatCurrency, formatMonth } from '../utils/format.js'

export default function IncomeExpenseChart({ months }) {
  return (
    <section className="chart-card" aria-labelledby="income-expense-title">
      <h2 id="income-expense-title">Monthly income and expenses</h2>
      {months.length === 0 ? (
        <p className="chart-empty">Add a transaction to see monthly totals.</p>
      ) : (
        <>
          <div className="chart-plot">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={months}
                title="Monthly income and expenses"
                desc="Two bars compare income and expenses for each month. Open View monthly figures for exact amounts."
              >
                <CartesianGrid stroke="#d9e5de" vertical={false} />
                <XAxis dataKey="month" tickFormatter={formatMonth} tick={{ fontSize: 12 }} />
                <YAxis tickFormatter={formatCurrency} width={76} tick={{ fontSize: 12 }} />
                <Tooltip formatter={formatCurrency} labelFormatter={formatMonth} />
                <Legend />
                <Bar dataKey="incomeCents" name="Income" fill="#17664c" maxBarSize={32} isAnimationActive={false} />
                <Bar dataKey="expenseCents" name="Expenses" fill="#5e707c" maxBarSize={32} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <details className="chart-values">
            <summary>View monthly figures</summary>
            <table>
              <caption>Monthly totals in USD</caption>
              <thead>
                <tr>
                  <th scope="col">Month</th>
                  <th scope="col">Income</th>
                  <th scope="col">Expenses</th>
                </tr>
              </thead>
              <tbody>
                {months.map(({ month, incomeCents, expenseCents }) => (
                  <tr key={month}>
                    <th scope="row">{formatMonth(month)}</th>
                    <td>{formatCurrency(incomeCents)}</td>
                    <td>{formatCurrency(expenseCents)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        </>
      )}
    </section>
  )
}
