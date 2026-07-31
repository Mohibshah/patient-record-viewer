import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
import PatientForm from './PatientForm'

const AVATAR_COLORS = ['#2C5C8A', '#1B8F80', '#B8860B', '#7C5CBF', '#B3483B']

function colorForName(name) {
  const sum = [...name].reduce((acc, ch) => acc + ch.charCodeAt(0), 0)
  return AVATAR_COLORS[sum % AVATAR_COLORS.length]
}

function initialsForName(name) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join('')
}

function statusClassFor(condition) {
  const value = (condition || '').toLowerCase()
  if (!value) return 'status-unspecified'
  if (value.includes('normal') || value.includes('stable')) return 'status-normal'
  if (value.includes('critical') || value.includes('urgent')) return 'status-watch'
  return 'status-watch'
}

export default function PatientList() {
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)
  const [userEmail, setUserEmail] = useState('')

  const fetchPatients = async () => {
    setLoading(true)
    const { data, error } = await supabase.from('patients').select('*').order('created_at', { ascending: false })
    if (error) console.error(error)
    else setPatients(data)
    setLoading(false)
  }

  useEffect(() => {
    fetchPatients()
    supabase.auth.getUser().then(({ data }) => setUserEmail(data?.user?.email || ''))
  }, [])

  const handleDelete = async (id) => {
    const { error } = await supabase.from('patients').delete().eq('id', id)
    if (error) {
      alert(error.message)
      return
    }
    fetchPatients()
  }

  const handleSignOut = async () => { await supabase.auth.signOut() }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-brand">
          <div className="topbar-mark">PR</div>
          <div>
            <div className="topbar-title">Patient Records</div>
            <div className="topbar-sub">Practice Fellow · Staff console</div>
          </div>
        </div>
        <div className="topbar-right">
          {userEmail && <span className="topbar-email">{userEmail}</span>}
          <button className="btn btn-ghost" onClick={handleSignOut}>Sign out</button>
        </div>
      </header>

      <main className="main">
        <div className="page-header">
          <div>
            <h1>Patients</h1>
            <p>View, add, and manage patient records.</p>
          </div>
          {!loading && <span className="count-chip">{patients.length} total</span>}
        </div>

        <PatientForm onAdded={fetchPatients} />

        <div className="card table-card">
          {loading ? (
            <div className="loading-row">Loading patients…</div>
          ) : patients.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-title">No patients yet</div>
              <div className="empty-state-sub">Add your first patient using the form above.</div>
            </div>
          ) : (
            <table>
              <thead>
                <tr><th>Name</th><th>Age</th><th>Status</th><th></th></tr>
              </thead>
              <tbody>
                {patients.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className="patient-name-cell">
                        <div className="avatar" style={{ background: colorForName(p.name) }}>
                          {initialsForName(p.name)}
                        </div>
                        <span className="patient-name">{p.name}</span>
                      </div>
                    </td>
                    <td>{p.age}</td>
                    <td>
                      <span className={`status-pill ${statusClassFor(p.condition)}`}>
                        {p.condition || 'Unspecified'}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button className="btn-danger-text" onClick={() => handleDelete(p.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  )
}