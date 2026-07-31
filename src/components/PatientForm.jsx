import { useState } from 'react'
import { supabase } from '../supabaseClient'

export default function PatientForm({ onAdded }) {
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [condition, setCondition] = useState('')
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    const { error } = await supabase.from('patients').insert({ name, age: Number(age), condition })
    setSaving(false)
    if (error) {
      alert(error.message)
      return
    }
    setName('')
    setAge('')
    setCondition('')
    onAdded()
  }

  return (
    <div className="card form-card">
      <h2>Add patient</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input id="name" placeholder="Jane Doe" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="age">Age</label>
            <input id="age" type="number" min="0" placeholder="34" value={age} onChange={(e) => setAge(e.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="condition">Status</label>
            <input id="condition" placeholder="Normal, Under review…" value={condition} onChange={(e) => setCondition(e.target.value)} />
          </div>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Adding…' : 'Add patient'}
          </button>
        </div>
      </form>
    </div>
  )
}