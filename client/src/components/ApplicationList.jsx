const STATUS_CLASS = {
  Applied: 'applied',
  Interview: 'interview',
  Offer: 'offer',
  Rejected: 'rejected',
}

function formatDate(date) {
  if (!date) return '—'
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(date))
}

function initials(company) {
  return company
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
}

function ApplicationList({ applications, loading, onEdit, onDelete }) {
  if (loading) {
    return <div className="list-state" role="status"><span className="spinner" />Loading applications…</div>
  }

  if (!applications.length) {
    return (
      <div className="empty-state">
        <span className="empty-icon" aria-hidden="true">⌕</span>
        <h3>No applications here yet</h3>
        <p>Add an opportunity to start building your pipeline.</p>
      </div>
    )
  }

  return (
    <div className="application-list">
      {applications.map((application) => (
        <article className="application-row" key={application._id}>
          <div className="company-avatar" aria-hidden="true">{initials(application.company)}</div>
          <div className="application-main">
            <div className="application-title">
              <h3>{application.company}</h3>
              <span className={`status-badge status-${STATUS_CLASS[application.status] || 'applied'}`}>
                <span className="status-dot" />{application.status}
              </span>
            </div>
            <p className="application-role">{application.role}</p>
            <div className="application-meta">
              <span><span aria-hidden="true">◷</span> {formatDate(application.appliedDate)}</span>
              {application.notes && <span className="application-notes">{application.notes}</span>}
            </div>
          </div>
          <div className="row-actions">
            <button type="button" className="icon-button" onClick={() => onEdit(application)} aria-label={`Edit ${application.company}`} title="Edit">✎</button>
            <button type="button" className="icon-button delete-button" onClick={() => onDelete(application)} aria-label={`Delete ${application.company}`} title="Delete">×</button>
          </div>
        </article>
      ))}
    </div>
  )
}

export default ApplicationList
