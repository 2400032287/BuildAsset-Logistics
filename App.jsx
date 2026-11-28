import { useState } from 'react'
import api from './services/api'

const initialEquipment = [
  { id: 'EX-101', name: 'Excavator', category: 'Earthmoving', status: 'Available', rate: '₹8,000/day' },
  { id: 'CR-205', name: 'Mobile Crane', category: 'Lifting', status: 'Available', rate: '₹12,000/day' },
  { id: 'BL-310', name: 'Bulldozer', category: 'Earthmoving', status: 'Maintenance', rate: '₹9,500/day' }
]

export default function App() {
  const [equipment, setEquipment] = useState(initialEquipment)
  const [message, setMessage] = useState('Demo data is displayed. Connect the Equipment API to load database records.')

  async function loadEquipment() {
    try {
      const response = await api.get('/equipment')
      setEquipment(response.data)
      setMessage('Equipment loaded from backend.')
    } catch {
      setMessage('Backend is not connected yet. Showing sample equipment; start the services and implement GET /api/equipment.')
    }
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">Build<span>Asset</span></div>
        <p className="side-label">WORKSPACE</p>
        <a className="active" href="#overview">Overview</a>
        <a href="#equipment">Equipment</a>
        <a href="#contractors">Contractors</a>
        <a href="#rentals">Rentals</a>
        <a href="#dispatch">Dispatch</a>
        <div className="sidebar-bottom">Construction fleet<br/>rental & logistics</div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div><span className="eyebrow">BUILDASSET LOGISTICS</span><h1>Operations overview</h1></div>
          <div className="avatar">BA</div>
        </header>

        <section className="welcome">
          <div><p className="eyebrow light">FLEET MANAGEMENT</p><h2>Manage equipment. Move projects forward.</h2>
          <p>Monitor your machinery, rentals and job-site dispatch operations in one place.</p></div>
          <div className="welcome-mark">▦</div>
        </section>

        <section className="stats">
          <article><span>Total equipment</span><strong>{equipment.length}</strong><small>In catalogue</small></article>
          <article><span>Available</span><strong>{equipment.filter(x => x.status === 'Available').length}</strong><small>Ready to rent</small></article>
          <article><span>Active rentals</span><strong>0</strong><small>Connect Rental Service</small></article>
          <article><span>Pending dispatch</span><strong>0</strong><small>Connect Dispatch Service</small></article>
        </section>

        <section className="panel" id="equipment">
          <div className="panel-heading"><div><p className="eyebrow">INVENTORY</p><h2>Equipment catalogue</h2></div>
            <button onClick={loadEquipment}>Load from backend ↗</button></div>
          <p className="message">{message}</p>
          <div className="table-wrap"><table><thead><tr><th>Equipment ID</th><th>Name</th><th>Category</th><th>Daily rate</th><th>Status</th></tr></thead>
            <tbody>{equipment.map((item, index) => <tr key={item.equipmentId || item.id || index}>
              <td>{item.equipmentId || item.id}</td><td className="name">{item.equipmentName || item.name}</td>
              <td>{item.category}</td><td>{item.pricePerDay ? `₹${item.pricePerDay}` : item.rate}</td>
              <td><span className={`status ${(item.status || '').toLowerCase()}`}>{item.status}</span></td>
            </tr>)}</tbody></table></div>
        </section>
        <footer>BuildAsset Logistics · Starter application</footer>
      </main>
    </div>
  )
}
