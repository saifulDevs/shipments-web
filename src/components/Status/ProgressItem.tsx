import { Fragment } from 'react'

interface ProgressItemProps {
  label: string
  status: 'completed' | 'processing' | 'pending'
}

export default function ProgressItem({ label, status }: ProgressItemProps) {
  return (
    <div className="flex items-center gap-2 text-sm">
      {status === 'completed' && (
         <div className="h-5 w-5 rounded-full border-2 border-blue-400 border-dashed animate-spin-slow" />
      )}
      {status === 'processing' && (
         <div className="h-5 w-5 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
      )}
      <span className="text-blue-600 font-bold text-xs">
        {label}
      </span>
    </div>
  )
}
