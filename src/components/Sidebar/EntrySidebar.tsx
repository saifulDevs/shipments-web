import { useState } from 'react'
import FeeInput from './FeeInput'
import TotalSummary from './TotalSummary'
import FinalizeSidebarButton from './FinalizeSidebarButton'

export default function EntrySidebar() {
  const [fees, setFees] = useState({
    icd: '150.00',
    csf: '45.00',
    gdt: '25.00',
    port: '80.00',
    delivery: '0.00',
  })

  const handleChange = (key: keyof typeof fees) => (value: string) => {
    setFees((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="w-80 bg-white border-l border-gray-200 h-[calc(100vh-7rem)] sticky top-28 overflow-y-auto flex flex-col">
      <div className="p-6">
        <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">ENTRY FOR:</h3>
        <p className="text-lg font-bold text-gray-900">Matthew Hand-6G76</p>
      </div>

      <div className="flex-1 px-6 space-y-6">
        <div className="space-y-4">
          <FeeInput label="ICD Fee" value={fees.icd} onChange={handleChange('icd')} />
          <FeeInput label="CSF Fee" value={fees.csf} onChange={handleChange('csf')} />
          <FeeInput label="GDT Fee" value={fees.gdt} onChange={handleChange('gdt')} />
          <FeeInput label="Port Fees" value={fees.port} onChange={handleChange('port')} />
          <FeeInput label="Delivery & Handling" value={fees.delivery} onChange={handleChange('delivery')} />
        </div>

        <TotalSummary />
      </div>

      <div className="p-6 mt-auto">
        <FinalizeSidebarButton />
      </div>
    </div>
  )
}
