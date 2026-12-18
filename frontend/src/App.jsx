import { useCallback, useEffect, useMemo, useState } from 'react'
import { Activity, AlertCircle, Plus, Search, ShieldCheck } from 'lucide-react'
import { createIncident, deleteIncident, getIncidents, updateIncident } from './services/incidentApi'
import IncidentForm from './components/IncidentForm'
import IncidentTable from './components/IncidentTable'
import ConfirmDialog from './components/ConfirmDialog'
import Toast from './components/Toast'
import './App.css'

const emptyFilters = { search: '', status: 'All statuses', priority: 'All priorities' }

function getErrorMessage(error) {
  return error.response?.data?.message || error.message || 'Something went wrong. Please try again.'
}

async function fetchIncidents() {
  const data = await getIncidents()
  if (!Array.isArray(data)) {
    throw new Error('The incidents API returned an unexpected response.')
  }
  return data
}

function App() {
  const [incidents, setIncidents] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [filters, setFilters] = useState(emptyFilters)
  const [formOpen, setFormOpen] = useState(false)
  const [editingIncident, setEditingIncident] = useState(null)
  const [deletingIncident, setDeletingIncident] = useState(null)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState(null)

  const notify = useCallback((type, message) => {
    setToast({ type, message, id: Date.now() })
  }, [])

  const loadIncidents = async () => {
    setLoading(true)
    setLoadError('')
    try {
      const data = await fetchIncidents()
      setIncidents(data)
    } catch (error) {
      setLoadError(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true

    fetchIncidents()
      .then((data) => {
        if (active) setIncidents(data)
      })
      .catch((error) => {
        if (active) setLoadError(getErrorMessage(error))
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const stats = useMemo(() => ({
    total: incidents.length,
    open: incidents.filter((incident) => incident.status === 'Open').length,
    progress: incidents.filter((incident) => incident.status === 'In Progress').length,
    resolved: incidents.filter((incident) => incident.status === 'Resolved').length,
  }), [incidents])

  const visibleIncidents = useMemo(() => {
    const query = filters.search.trim().toLowerCase()
    return incidents.filter((incident) => {
      const matchesSearch = !query || [
        incident.title,
        incident.description,
        incident.category,
        incident.reportedBy,
      ].some((value) => value?.toLowerCase().includes(query))
      const matchesStatus = filters.status === 'All statuses' || incident.status === filters.status
      const matchesPriority = filters.priority === 'All priorities' || incident.priority === filters.priority
      return matchesSearch && matchesStatus && matchesPriority
    })
  }, [incidents, filters])

  const openCreateForm = () => {
    setEditingIncident(null)
    setFormOpen(true)
  }

  const openEditForm = (incident) => {
    setEditingIncident(incident)
    setFormOpen(true)
  }

  const saveIncident = async (formData) => {
    setSaving(true)
    try {
      if (editingIncident) {
        const updated = await updateIncident(editingIncident._id, formData)
        setIncidents((current) => current.map((item) => item._id === updated._id ? updated : item))
        notify('success', 'Incident updated successfully.')
      } else {
        const created = await createIncident(formData)
        setIncidents((current) => [created, ...current])
        notify('success', 'Incident created successfully.')
      }
      setFormOpen(false)
      setEditingIncident(null)
    } catch (error) {
      notify('error', getErrorMessage(error))
    } finally {
      setSaving(false)
    }
  }

  const confirmDelete = async () => {
    if (!deletingIncident) return
    try {
      await deleteIncident(deletingIncident._id)
      setIncidents((current) => current.filter((item) => item._id !== deletingIncident._id))
      notify('success', 'Incident deleted successfully.')
      setDeletingIncident(null)
    } catch (error) {
      notify('error', getErrorMessage(error))
    }
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="/" aria-label="CloudResolve home">
          <span className="brand-mark"><Activity size={21} strokeWidth={2.5} /></span>
          <span>cloud<span className="brand-light">resolve</span></span>
        </a>
        <div className="sidebar-section-label">WORKSPACE</div>
        <div className="nav-item nav-item-active">
          <span className="nav-indicator" />
          <Activity size={17} />
          <span>Incidents</span>
          <span className="nav-count">{stats.total}</span>
        </div>
        <div className="sidebar-bottom">
          <div className={`connection-indicator ${loadError ? 'connection-error' : ''}`}>
            <span /> {loading ? 'Connecting to API' : loadError ? 'API unavailable' : 'API connected'}
          </div>
          <div className="workspace-card">
            <div className="workspace-avatar"><ShieldCheck size={17} /></div>
            <div><strong>CloudResolve</strong><small>Incident workspace</small></div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb"><span>Workspace</span><span className="breadcrumb-slash">/</span><strong>Incidents</strong></div>
          <div className="topbar-right">
            <span className="live-status"><span /> Live</span>
            <div className="user-avatar" aria-label="User">CR</div>
          </div>
        </header>

        <div className="page-content">
          <section className="page-heading">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> OPERATIONS CENTER</div>
              <h1>Incident management</h1>
              <p className="page-subtitle">Monitor, triage, and resolve incidents across your infrastructure.</p>
            </div>
            <button type="button" className="button button-primary create-button" onClick={openCreateForm}>
              <Plus size={18} /> New incident
            </button>
          </section>

          <section className="stats-grid" aria-label="Incident statistics">
            <StatCard label="Total incidents" value={stats.total} icon={<Activity size={18} />} tone="blue" caption="All reported incidents" />
            <StatCard label="Open" value={stats.open} icon={<AlertCircle size={18} />} tone="red" caption="Awaiting investigation" />
            <StatCard label="In progress" value={stats.progress} icon={<Activity size={18} />} tone="amber" caption="Currently being handled" />
            <StatCard label="Resolved" value={stats.resolved} icon={<ShieldCheck size={18} />} tone="green" caption="Successfully closed" />
          </section>

          <section className="incident-panel">
            <div className="panel-heading">
              <div>
                <h2>All incidents <span className="heading-count">{stats.total}</span></h2>
                <p>Review and manage reported incidents</p>
              </div>
              <div className="filter-toolbar">
                <label className="search-field">
                  <Search size={16} />
                  <input
                    type="search"
                    placeholder="Search incidents..."
                    aria-label="Search incidents"
                    value={filters.search}
                    onChange={(event) => setFilters((current) => ({ ...current, search: event.target.value }))}
                  />
                </label>
                <select
                  aria-label="Filter by status"
                  value={filters.status}
                  onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value }))}
                >
                  <option>All statuses</option>
                  <option>Open</option>
                  <option>In Progress</option>
                  <option>Resolved</option>
                </select>
                <select
                  aria-label="Filter by priority"
                  value={filters.priority}
                  onChange={(event) => setFilters((current) => ({ ...current, priority: event.target.value }))}
                >
                  <option>All priorities</option>
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Critical</option>
                </select>
              </div>
            </div>

            {loadError ? (
              <div className="state-panel error-state">
                <div className="state-icon"><AlertCircle size={22} /></div>
                <h3>Couldn’t load incidents</h3>
                <p>{loadError}</p>
                <button className="button button-secondary" type="button" onClick={loadIncidents}>Try again</button>
              </div>
            ) : loading ? (
              <div className="state-panel loading-state" role="status">
                <span className="spinner" />
                <p>Loading incidents…</p>
              </div>
            ) : (
              <IncidentTable
                incidents={visibleIncidents}
                hasIncidents={incidents.length > 0}
                onEdit={openEditForm}
                onDelete={setDeletingIncident}
                onCreate={openCreateForm}
              />
            )}
            {!loadError && !loading && incidents.length > 0 && (
              <div className="table-footer">
                Showing <strong>{visibleIncidents.length}</strong> of <strong>{incidents.length}</strong> incidents
              </div>
            )}
          </section>
          <footer className="page-footer"><span>CloudResolve</span><span>Incident operations, made clear.</span></footer>
        </div>
      </main>

      {formOpen && (
        <IncidentForm
          incident={editingIncident}
          saving={saving}
          onClose={() => { setFormOpen(false); setEditingIncident(null) }}
          onSubmit={saveIncident}
        />
      )}
      {deletingIncident && (
        <ConfirmDialog
          title="Delete incident?"
          message={`“${deletingIncident.title}” will be permanently removed. This action cannot be undone.`}
          confirmLabel="Delete incident"
          onCancel={() => setDeletingIncident(null)}
          onConfirm={confirmDelete}
        />
      )}
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  )
}

function StatCard({ label, value, icon, tone, caption }) {
  return (
    <article className={`stat-card stat-${tone}`}>
      <div className="stat-top"><span className="stat-label">{label}</span><span className="stat-icon">{icon}</span></div>
      <div className="stat-value">{value}</div>
      <div className="stat-caption">{caption}</div>
    </article>
  )
}

export default App
