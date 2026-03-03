const severityClassMap = {
  Critical: 'sev-critical',
  High: 'sev-high',
  Medium: 'sev-medium',
  Low: 'sev-low',
}

function SeverityBadge({ level }) {
  const className = severityClassMap[level] || 'sev-low'
  return <span className={`severity-badge ${className}`}>{level}</span>
}

export default SeverityBadge
