import { AlertTriangle, ArrowUpRight, Pencil, Plus, Trash2 } from 'lucide-react'

function formatDate(value) {
  if (!value) return '—'
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '—' : new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).format(date)
}

function IncidentTable({ incidents, hasIncidents, onEdit, onDelete, onCreate }) {
  if (incidents.length === 0) {
    return (
      <div className="state-panel empty-state">
        <div className="state-icon"><AlertTriangle size={21} /></div>
        <h3>{hasIncidents ? 'No matching incidents' : 'Nothing to triage yet'}</h3>
        <p>{hasIncidents ? 'Try adjusting your search or filters.' : 'When an incident is reported, it will appear here.'}</p>
        {!hasIncidents && <button className="button button-primary" type="button" onClick={onCreate}><Plus size={16} /> Create first incident</button>}
      </div>
    )
  }

  return (
    <div className="table-scroll">
      <table className="incident-table">
        <thead>
          <tr>
            <th>Incident</th>
            <th>Category</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Reported by</th>
            <th>Created</th>
            <th><span className="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          {incidents.map((incident) => (
            <tr key={incident._id}>
              <td className="incident-cell">
                <div className="incident-title">{incident.title || 'Untitled incident'}</div>
                <div className="incident-description">{incident.description || 'No description provided'}</div>
              </td>
              <td><span className="category-label">{incident.category || 'Other'}</span></td>
              <td><span className={`priority-badge priority-${(incident.priority || 'medium').toLowerCase()}`}><span />{incident.priority || 'Medium'}</span></td>
              <td><span className={`status-badge status-${(incident.status || 'open').toLowerCase().replace(/\s+/g, '-')}`}><span />{incident.status || 'Open'}</span></td>
              <td><span className="reporter-cell"><span className="reporter-avatar">{(incident.reportedBy || '?').slice(0, 1).toUpperCase()}</span>{incident.reportedBy || 'Unknown'}</span></td>
              <td className="date-cell">{formatDate(incident.createdAt)}</td>
              <td>
                <div className="row-actions">
                  <button type="button" className="icon-button" aria-label={`Edit ${incident.title}`} title="Edit incident" onClick={() => onEdit(incident)}><Pencil size={15} /></button>
                  <button type="button" className="icon-button icon-button-danger" aria-label={`Delete ${incident.title}`} title="Delete incident" onClick={() => onDelete(incident)}><Trash2 size={15} /></button>
                  <ArrowUpRight className="row-chevron" size={15} aria-hidden="true" />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default IncidentTable
