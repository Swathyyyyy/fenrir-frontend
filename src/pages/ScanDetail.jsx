import { Link, useParams } from 'react-router-dom'

function ScanDetail() {
  const { scanId } = useParams()

  return (
    <main className="dashboard-page">
      <section className="dashboard-card">
        <h1>Scan Detail</h1>
        <p>Showing details for scan ID: {scanId}</p>
        <Link to="/dashboard" className="dashboard-link">
          Back to dashboard
        </Link>
      </section>
    </main>
  )
}

export default ScanDetail
