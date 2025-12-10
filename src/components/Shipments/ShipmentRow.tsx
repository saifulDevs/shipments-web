import { useState } from 'react'
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline'
import ShipmentDetails from './ShipmentDetails'

interface ShipmentRowProps {
  id: string
  owner: string
  pkgs: number
  cuFt: number
  freight: string
  total: string
  status: 'Submitted' | 'Ready' | 'Failed'
}

export default function ShipmentRow({ id, owner, pkgs, cuFt, freight, total, status }: ShipmentRowProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <>
      <div className={`grid grid-cols-12 gap-4 items-center px-6 py-5 border-b border-gray-100 hover:bg-gray-50 transition-colors ${expanded ? 'bg-gray-50' : 'bg-white'}`}>
        <div className="col-span-1 flex items-center gap-3">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600"
          />
          <button onClick={() => setExpanded(!expanded)} className="text-gray-400 hover:text-gray-600">
            {expanded ? <ChevronUpIcon className="h-4 w-4" /> : <ChevronDownIcon className="h-4 w-4" />}
          </button>
        </div>
        <div className="col-span-1 font-bold text-gray-900 text-sm">{id}</div>
        <div className="col-span-2 text-gray-900 font-medium text-sm truncate">{owner}</div>
        <div className="col-span-1 text-right text-gray-900 font-bold text-sm">{pkgs}</div>
        <div className="col-span-1 text-right text-gray-900 font-bold text-sm">{cuFt}</div>
        <div className="col-span-1 text-right text-gray-900 font-medium text-sm">{freight}</div>
        <div className="col-span-1 text-right font-bold text-gray-900 text-sm">{total}</div>
        <div className="col-span-1 flex justify-center">
          <button className="text-xs font-bold text-gray-900 underline decoration-gray-400 underline-offset-4 hover:text-blue-600">VIEW</button>
        </div>
        <div className="col-span-2 flex justify-center">
          <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
            status === 'Submitted' ? 'bg-green-100 text-green-700' :
            status === 'Ready' ? 'bg-blue-100 text-blue-700' :
            'bg-red-100 text-red-700'
          }`}>
            {status}
          </span>
        </div>
        <div className="col-span-1 text-right">
           {/* Placeholder for potential actions */}
        </div>
      </div>
      {expanded && <ShipmentDetails />}
    </>
  )
}
