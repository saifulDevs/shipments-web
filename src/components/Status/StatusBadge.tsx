interface StatusBadgeProps {
  status: 'Submitted' | 'Ready for submission' | 'Failed' | 'Processing'
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const styles = {
    'Submitted': 'bg-green-100 text-green-800 ring-green-600/20',
    'Ready for submission': 'bg-blue-100 text-blue-800 ring-blue-600/20',
    'Failed': 'bg-red-100 text-red-800 ring-red-600/20',
    'Processing': 'bg-yellow-100 text-yellow-800 ring-yellow-600/20',
  }

  return (
    <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${styles[status]}`}>
      {status}
    </span>
  )
}
