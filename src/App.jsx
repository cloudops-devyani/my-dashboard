import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [batteries, setBatteries] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('http://localhost:3001/api/batteries')
      .then((response) => response.json())
      .then((data) => {
        setBatteries(data)
        setLoading(false)
      })
  }, [])

  return (
    <div style={{ padding: '20px' }}>
      <h1>Battery Dashboard</h1>

      {loading ? (
        <p>Loading data from the server...</p>
      ) : (
        <>
          <p>Showing {batteries.length} batteries</p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
              gap: '16px',
            }}
          >
            {batteries.map((battery) => (
              <div
                key={battery.id}
                style={{
                  border: '1px solid #ccc',
                  borderRadius: '8px',
                  padding: '16px',
                  backgroundColor: battery.charge < 20 ? '#ffe5e5' : '#e8f5e9',
                }}
              >
                <h3>Battery {battery.id}</h3>
                <p>Charge: {battery.charge}%</p>
                <p>In: {battery.truck}</p>
                {battery.charge < 20 && (
                  <p style={{ color: 'red', fontWeight: 'bold' }}>⚠️ Low battery</p>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default App