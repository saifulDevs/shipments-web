import { useState } from 'react'
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline'
import ShipmentDetails from './ShipmentDetails'
import Checkbox from '~/components/Common/Checkbox'
import { SHIPMENT_TABLE_GRID } from '~/constants/grid'

interface ShipmentRowProps {
  id: string
  owner: string
  pkgs: number
  cuFt: number
  freight: string
  total: string
  status: 'Submitted' | 'Ready' | 'Failed'
  selected?: boolean
  onSelect?: () => void
  checked?: boolean
  onCheck?: () => void
}

export default function ShipmentRow({ id, owner, pkgs, cuFt, freight, total, status, selected, onSelect, checked, onCheck }: ShipmentRowProps) {
  const [expanded, setExpanded] = useState(false)

  const handleRowClick = () => {
    // If clicking the checkbox or its container, don't toggle expansion
    // (Checkbox click is handled by its own onChange, but we want to prevent expansion)
    // Actually, onSelect is passed to the row, but we want expansion on click.
    // Let's make the whole row toggle expansion, except when clicking specific actions.
    if (onSelect) onSelect();
    setExpanded(!expanded);
  }

  return (
    <>
      <div 
        onClick={handleRowClick}
        className={`grid ${SHIPMENT_TABLE_GRID} h-[52px] gap-0 items-center px-2 border-b border-gray-100 transition-all duration-200 cursor-pointer min-w-[1000px] hover:bg-gray-50
         
          ${expanded ? 'bg-gray-50' : ''}
        `}
      >
        <div className="flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
          <Checkbox checked={checked} onChange={onCheck} />
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={(e) => {
              e.stopPropagation()
              setExpanded(!expanded)
            }} 
            className="text-gray-400 hover:text-gray-600 transition-colors p-1 hover:bg-gray-100 rounded-full"
          >
            {expanded ? <ChevronUpIcon className="h-4 w-4" /> : <ChevronDownIcon className="h-4 w-4" />}
          </button>
          <span className={`font-bold text-sm tracking-tight ${selected ? 'text-blue-600' : 'text-gray-900'}`}>{id}</span>
        </div>
        <div className="text-gray-600 font-medium text-sm truncate">{owner}</div>
        <div className="text-right text-gray-900 font-bold text-sm">{pkgs}</div>
        <div className="text-right text-gray-900 font-bold text-sm">{cuFt}</div>
        <div className="text-right text-gray-600 font-medium text-sm">{freight}</div>
        <div className="text-right font-bold text-gray-900 text-sm">{total}</div>
        <div className="flex justify-center">
          <button className="text-xs font-medium text-gray-600 underline decoration-gray-300 underline-offset-4 hover:text-blue-600 hover:decoration-blue-600 transition-all">view</button>
        </div>
        <div className="flex justify-center">
          <span className={`inline-flex items-center rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider shadow-sm ${
            status === 'Submitted' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' :
            status === 'Ready' ? 'bg-blue-100 text-blue-700 border border-blue-200' :
            'bg-red-100 text-red-700 border border-red-200'
          }`}>
            {status}
          </span>
        </div>
      </div>
      {expanded && (
        <div className="bg-gray-50">
          <ShipmentDetails />
        </div>
      )}
    </>
  )
}
