import { useCallback, useEffect, useState } from 'react'
import {
  createApplication,
  deleteApplication,
  getApplications,
  getStats,
  updateApplication,
} from './api/applications'
import ApplicationForm from './components/ApplicationForm'
import ApplicationList from './components/ApplicationList'
import StatsCards from './components/StatsCards'
import './App.css'

const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected']

function getErrorMessage(error) {
  return error.response?.data?.message || error.message || 'Something went wrong.'
}

function App() {
  const [applications, setApplications] = useState([])
  const [stats, setStats] = useState({})
  const [filter, setFilter] = useState('')
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const loadData = useCallback(async () => {
    try {
      const [applicationData, statsData] = await Promise.all([
        getApplications(filter),
        getStats(),
      ])
      setApplications(applicationData)
      setStats(statsData)
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setLoading(false)
    }
  }, [filter])

  useEffect(() => {
    // Load external API data on mount and whenever the status filter changes.
    // oxlint-disable-next-line react(set-state-in-effect)
    loadData()
  }, [loadData])

  async function handleSave(values) {
    setSaving(true)
    setLoading(true)
    setError('')
    try {
      if (editing) {
        await updateApplication(editing._id, values)
      } else {
        await createApplication(values)
      }
      setEditing(null)
      await loadData()
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(application) {
    if (!window.confirm(`Delete the application to ${application.company}?`)) return

    setError('')
    setLoading(true)
    try {
      await deleteApplication(application._id)
      if (editing?._id === application._id) setEditing(null)
      await loadData()
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    }
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Career Ledger home">
          <span className="brand-mark" aria-hidden="true">C</span>
          <span>career<span className="brand-light">ledger</span></span>
        </a>
        <span className="topbar-caption">YOUR SEARCH, IN GOOD ORDER</span>
      </header>

      <section className="intro">
        <div>
          <p className="eyebrow">APPLICATION DASHBOARD</p>
          <h1>Make your next move.</h1>
          <p className="intro-copy">A clearer view of every opportunity you’re pursuing.</p>
        </div>
        <div className="date-note">
          <span className="date-dot" />
          <span>One step at a time</span>
        </div>
      </section>

      {error && (
        <div className="alert" role="alert">
          <span>{error}</span>
          <button type="button" className="alert-retry" onClick={() => {
            setLoading(true)
            setError('')
            loadData()
          }}>Try again</button>
        </div>
      )}

      <StatsCards stats={stats} statuses={STATUSES} loading={loading} />

      <section className="workspace">
        <div className="form-column">
          <ApplicationForm
            key={editing?._id || 'new'}
            application={editing}
            onSubmit={handleSave}
            onCancel={() => setEditing(null)}
            saving={saving}
          />
          <aside className="aside-note">
            <span className="note-icon" aria-hidden="true">✳</span>
            <p><strong>Keep the momentum.</strong> Small, consistent steps add up. Update your progress as you go.</p>
          </aside>
        </div>

        <section className="applications-panel" aria-labelledby="applications-heading">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">YOUR PIPELINE</p>
              <h2 id="applications-heading">Applications</h2>
            </div>
            <label className="filter-control">
              <span className="sr-only">Filter applications by status</span>
              <select value={filter} onChange={(event) => {
                setLoading(true)
                setError('')
                setFilter(event.target.value)
              }}>
                <option value="">All statuses</option>
                {STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
              </select>
            </label>
          </div>
          <ApplicationList
            applications={applications}
            loading={loading}
            onEdit={setEditing}
            onDelete={handleDelete}
          />
        </section>
      </section>

      <footer className="footer">
        <span>CAREER LEDGER</span>
        <span>Every application is progress.</span>
      </footer>
    </main>
  )
}

export default App
