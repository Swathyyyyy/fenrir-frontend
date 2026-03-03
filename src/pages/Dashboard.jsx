import { Link } from 'react-router-dom'

function Dashboard() {
  return (
    <main className="dashboard-page">
      <section className="dashboard-card">
        <h1>Dashboard</h1>
        <p>You are signed in. This is the destination after login.</p>
        <Link to="/scan/001" className="dashboard-link">
          Open sample scan detail
        </Link>
      </section>
    </main>
  )
}

export default Dashboard
