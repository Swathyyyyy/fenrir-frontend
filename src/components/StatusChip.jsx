const statusClassMap = {
  Completed: 'status-completed',
  Scheduled: 'status-scheduled',
  Failed: 'status-failed',
}

function StatusChip({ status }) {
  const className = statusClassMap[status] || 'status-scheduled'
  return <span className={`status-chip ${className}`}>{status}</span>
}

export default StatusChip
