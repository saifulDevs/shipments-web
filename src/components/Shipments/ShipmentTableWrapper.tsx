import type { ReactNode } from 'react'

interface ShipmentTableWrapperProps {
  children: ReactNode
}

export default function ShipmentTableWrapper({ children }: ShipmentTableWrapperProps) {
  return (
    <div className="bg-white shadow-sm ring-1 ring-gray-900/5 sm:rounded-xl overflow-hidden">
      {children}
    </div>
  )
}
