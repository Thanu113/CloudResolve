import { useState } from 'react'
import { X } from 'lucide-react'

const categories = ['Server', 'Network', 'Database', 'Security', 'Application', 'Other']
const priorities = ['Low', 'Medium', 'High', 'Critical']
const statuses = ['Open', 'In Progress', 'Resolved']

function IncidentForm({ incident, saving, onClose, onSubmit }) {
  const [values, setValues] = useState({
    title: incident?.title ?? '',
    description: incident?.description ?? '',
    category: incident?.category ?? 'Other',
    priority: incident?.priority ?? 'Medium',
    status: incident?.status ?? 'Open',
    reportedBy: incident?.reportedBy ?? '',
  })
  const [errors, setErrors] = useState({})

  const updateValue = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const submitForm = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!values.title.trim()) nextErrors.title = 'Enter an incident title.'
    if (values.title.trim().length > 100) nextErrors.title = 'Title must be 100 characters or fewer.'
    if (!values.description.trim()) nextErrors.description = 'Enter a description.'
    if (values.description.trim().length > 1000) nextErrors.description = 'Description must be 1,000 characters or fewer.'
    if (!values.reportedBy.trim()) nextErrors.reportedBy = 'Enter the reporter name.'
    if (values.reportedBy.trim().length > 100) nextErrors.reportedBy = 'Reporter name must be 100 characters or fewer.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      onSubmit({
        ...values,
        title: values.title.trim(),
        description: values.description.trim(),
        reportedBy: values.reportedBy.trim(),
      })
    }
  }

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal-card form-modal" role="dialog" aria-modal="true" aria-labelledby="incident-form-title">
        <div className="modal-heading">
          <div>
            <div className="modal-kicker">{incident ? 'UPDATE RECORD' : 'NEW REPORT'}</div>
            <h2 id="incident-form-title">{incident ? 'Edit incident' : 'Create incident'}</h2>
            <p>Provide the details below to {incident ? 'update this incident.' : 'report a new incident.'}</p>
          </div>
          <button type="button" className="icon-button modal-close" onClick={onClose} aria-label="Close form" disabled={saving}><X size={19} /></button>
        </div>
        <form className="incident-form" onSubmit={submitForm} noValidate>
          <label className="form-field form-field-full">
            <span>Incident title <em>*</em></span>
            <input name="title" value={values.title} onChange={updateValue} maxLength={100} placeholder="e.g. API latency elevated" autoFocus aria-invalid={Boolean(errors.title)} />
            {errors.title && <small className="field-error">{errors.title}</small>}
          </label>
          <label className="form-field form-field-full">
            <span>Description <em>*</em></span>
            <textarea name="description" value={values.description} onChange={updateValue} maxLength={1000} rows={4} placeholder="Describe what happened and any known impact…" aria-invalid={Boolean(errors.description)} />
            <span className="field-meta">{errors.description ? <small className="field-error">{errors.description}</small> : <small>{values.description.length}/1,000</small>}</span>
          </label>
          <label className="form-field">
            <span>Category</span>
            <select name="category" value={values.category} onChange={updateValue}>
              {categories.map((category) => <option key={category}>{category}</option>)}
            </select>
          </label>
          <label className="form-field">
            <span>Priority</span>
            <select name="priority" value={values.priority} onChange={updateValue}>
              {priorities.map((priority) => <option key={priority}>{priority}</option>)}
            </select>
          </label>
          {incident && (
            <label className="form-field">
              <span>Status</span>
              <select name="status" value={values.status} onChange={updateValue}>
                {statuses.map((status) => <option key={status}>{status}</option>)}
              </select>
            </label>
          )}
          <label className={`form-field ${incident ? '' : 'form-field-full'}`}>
            <span>Reported by <em>*</em></span>
            <input name="reportedBy" value={values.reportedBy} onChange={updateValue} maxLength={100} placeholder="Name of the reporter" aria-invalid={Boolean(errors.reportedBy)} />
            {errors.reportedBy && <small className="field-error">{errors.reportedBy}</small>}
          </label>
          <div className="form-actions form-field-full">
            <button type="button" className="button button-secondary" onClick={onClose} disabled={saving}>Cancel</button>
            <button type="submit" className="button button-primary" disabled={saving}>
              {saving && <span className="button-spinner" />}
              {saving ? 'Saving…' : incident ? 'Save changes' : 'Create incident'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default IncidentForm
