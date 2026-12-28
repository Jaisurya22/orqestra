import { useState } from 'react'
import './App.css'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [showReleaseForm, setShowReleaseForm] = useState(false)

  const pages = ['Dashboard', 'Releases', 'Deployments', 'Incidents']

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="brand">Orqestra</h2>

        <nav>
          {pages.map((page) => (
            <a
              key={page}
              href="#"
              className={activePage === page ? 'active' : ''}
              onClick={(event) => {
                event.preventDefault()
                setActivePage(page)
              }}
            >
              {page}
            </a>
          ))}
        </nav>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <h1>{activePage}</h1>
          <span>Engineering workspace</span>
        </header>

        <section className="welcome">
  <div className="section-header">
    <div>
      <h2>{activePage}</h2>
      <p>Manage your engineering releases.</p>
    </div>

    {activePage === 'Releases' && (
    <button
  className="primary-button"
  onClick={() => setShowReleaseForm(true)}
  >
  + Create Release
  </button>
    )}
  </div>

  {activePage === 'Releases' && !showReleaseForm && (
  <div className="empty-state">
      <h3>No releases yet</h3>
      <p>Create your first release to start tracking deployments.</p>
    </div>
  )}
  {showReleaseForm && (
    <div className="release-form">
      <h3>Create New Release</h3>

      <input type="text" placeholder="Release name" />
      <input type="text" placeholder="Version (e.g. v1.0.0)" />
      <textarea placeholder="Release description" />

      <button onClick={() => setShowReleaseForm(false)}>
        Cancel
      </button>
    </div>
  )}
</section>
      </main>
    </div>
  )
}

export default App