const CARD_STYLES = {
  Applied: { className: 'stat-applied', icon: '↗' },
  Interview: { className: 'stat-interview', icon: '◷' },
  Offer: { className: 'stat-offer', icon: '✳' },
  Rejected: { className: 'stat-rejected', icon: '↘' },
}

function StatsCards({ stats, statuses, loading }) {
  return (
    <section className="stats-grid" aria-label="Application statistics">
      {statuses.map((status) => {
        const style = CARD_STYLES[status]
        return (
          <article className={`stat-card ${style.className}`} key={status}>
            <span className="stat-icon" aria-hidden="true">{style.icon}</span>
            <div>
              <p>{status}</p>
              <strong aria-live="polite">{loading ? '—' : stats[status] ?? 0}</strong>
            </div>
            <span className="stat-label">TOTAL</span>
          </article>
        )
      })}
    </section>
  )
}

export default StatsCards
