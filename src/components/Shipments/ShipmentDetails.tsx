import { ChevronUpIcon } from '@heroicons/react/20/solid'
import DetailsRow from './DetailsRow'

export default function ShipmentDetails() {
  return (
    <div className="w-full px-6 py-4">
      {/* Header Section with #F4F4F4 background and rounded */}
      <div className="bg-[#F4F4F4] rounded-lg px-4 py-3 mb-3">
        <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">SHIPMENT DETAILS</h4>
        <h3 className="text-lg font-medium text-gray-900">Solar Parts</h3>
      </div>
      
      {/* Body Section with white background */}
      <div className="bg-white rounded-lg border border-gray-100 overflow-hidden">
        <div className="grid grid-cols-12 gap-4 border-b border-gray-100 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-gray-400">
          <div className="col-span-2 flex items-center gap-1">ID <ChevronUpIcon className="h-3 w-3" /></div>
          <div className="col-span-6 flex items-center gap-1">ITEM <ChevronUpIcon className="h-3 w-3" /></div>
          <div className="col-span-2 text-right flex items-center justify-end gap-1">CU FT <ChevronUpIcon className="h-3 w-3" /></div>
          <div className="col-span-2 text-right flex items-center justify-end gap-1">FREIGHT <ChevronUpIcon className="h-3 w-3" /></div>
        </div>
        <DetailsRow id="8BG56FD" item="Black iPad" cuFt="1.4" freight="$45.00" />
        <DetailsRow id="8BG56FD" item="Black iPad" cuFt="1.4" freight="$45.00" />
      </div>
      
      <div className="flex justify-end gap-3 mt-4">
        <button className="text-xs font-bold text-blue-600 underline decoration-blue-200 underline-offset-4 hover:text-blue-700">UPLOAD</button>
        <span className="inline-flex items-center rounded-md bg-orange-100 px-2 py-1 text-xs font-bold text-orange-700">
          Ready for submission
        </span>
      </div>
    </div>
  )
}
