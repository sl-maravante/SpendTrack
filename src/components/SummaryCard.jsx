export default function SummaryCard({ label, value, detail, featured }) {
  const className = featured ? 'summary-card summary-card--featured' : 'summary-card'

  return (
    <div className={className}>
      <dt>{label}</dt>
      <dd>
        <strong>{value}</strong>
        {detail && <span>{detail}</span>}
      </dd>
    </div>
  )
}
