import { useState } from 'react'

const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected']

function emptyValues() {
  return {
    company: '',
    role: '',
    status: 'Applied',
    appliedDate: new Date().toISOString().slice(0, 10),
    notes: '',
  }
}

function getApplicationValues(application) {
  if (!application) return emptyValues()

  return {
    company: application.company || '',
    role: application.role || '',
    status: application.status || 'Applied',
    appliedDate: application.appliedDate
      ? new Date(application.appliedDate).toISOString().slice(0, 10)
      : new Date().toISOString().slice(0, 10),
    notes: application.notes || '',
  }
}

function ApplicationForm({ application, onSubmit, onCancel, saving }) {
  const [values, setValues] = useState(() => getApplicationValues(application))
  const [validationError, setValidationError] = useState('')

  function updateField(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function submit(event) {
    event.preventDefault()
    if (!values.company.trim() || !values.role.trim()) {
      setValidationError('Company and role are required.')
      return
    }
    if (!values.appliedDate || Number.isNaN(new Date(values.appliedDate).getTime())) {
      setValidationError('Enter a valid applied date.')
      return
    }

    setValidationError('')
    await onSubmit({ ...values, company: values.company.trim(), role: values.role.trim() })
  }

  return (
    <section className="form-card" aria-labelledby="form-heading">
      <div className="form-card-heading">
        <div className="form-icon" aria-hidden="true">{application ? '↗' : '+'}</div>
        <div>
          <p className="eyebrow">{application ? 'UPDATE YOUR PIPELINE' : 'A NEW OPPORTUNITY'}</p>
          <h2 id="form-heading">{application ? 'Edit application' : 'Add application'}</h2>
        </div>
      </div>

      <form onSubmit={submit} noValidate>
        <label className="field">
          <span>Company <span className="required">*</span></span>
          <input name="company" value={values.company} onChange={updateField} placeholder="e.g. Northstar Labs" maxLength={120} required />
        </label>
        <label className="field">
          <span>Role <span className="required">*</span></span>
          <input name="role" value={values.role} onChange={updateField} placeholder="e.g. Product Designer" maxLength={120} required />
        </label>
        <div className="field-row">
          <label className="field">
            <span>Status</span>
            <select name="status" value={values.status} onChange={updateField}>
              {STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
            </select>
          </label>
          <label className="field">
            <span>Applied date</span>
            <input name="appliedDate" type="date" value={values.appliedDate} onChange={updateField} required />
          </label>
        </div>
        <label className="field">
          <span>Notes <span className="field-optional">OPTIONAL</span></span>
          <textarea name="notes" value={values.notes} onChange={updateField} placeholder="Anything you want to remember..." rows="3" maxLength={2000} />
        </label>

        {validationError && <p className="form-error" role="alert">{validationError}</p>}

        <div className="form-actions">
          {application && <button className="button button-quiet" type="button" onClick={onCancel}>Cancel</button>}
          <button className="button button-primary" type="submit" disabled={saving}>
            {saving ? 'Saving…' : application ? 'Save changes' : 'Add to tracker'}
            {!saving && <span aria-hidden="true">→</span>}
          </button>
        </div>
      </form>
    </section>
  )
}

export default ApplicationForm
