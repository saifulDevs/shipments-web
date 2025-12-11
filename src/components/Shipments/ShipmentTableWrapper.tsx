import type { ReactNode } from 'react'

interface ShipmentTableWrapperProps {
  children: ReactNode
}

export default function ShipmentTableWrapper({ children }: ShipmentTableWrapperProps) {
  return (
    <div className="bg-white shadow-[0_2px_10px_rgb(0,0,0,0.02)] border border-gray-100 sm:rounded-2xl overflow-hidden">
      {children}
    </div>
  )
}
