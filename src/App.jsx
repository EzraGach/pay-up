import './App.css'

export default function App() {
  return (
    <div className="app">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>KAIZEN MARTIAL ARTS KENYA</h1>
          <p className="tagline">Discipline. Honor. Excellence.</p>
        </div>
      </section>

      {/* Balance Due Section */}
      <section className="section balance-section">
        <div className="container">
          <div className="balance-card">
            <p className="balance-label">Outstanding Balance</p>
            <div className="balance-amount">8,000 KES</div>
            <p className="balance-note">Please settle the outstanding balance to continue accessing your products</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2026 Kaizen Martial Arts Kenya. All rights reserved.</p>
      </footer>
    </div>
  )
}
