import { ChevronUpDownIcon } from '@heroicons/react/20/solid'
import Checkbox from '~/components/Common/Checkbox'
import { SHIPMENT_TABLE_GRID } from '~/constants/grid'

interface TableHeaderProps {
  checked?: boolean
  indeterminate?: boolean
  onCheck?: (checked: boolean) => void
}

export default function TableHeader({ checked, indeterminate, onCheck }: TableHeaderProps) {
  return (
    <div className={`grid ${SHIPMENT_TABLE_GRID} gap-0 border-b border-gray-200 bg-white px-2 py-3 text-[10px] font-bold uppercase tracking-widest text-gray-500 items-center min-w-[1000px] sticky top-0 z-10`}>
      <div className="flex items-center justify-center">
        <Checkbox 
          checked={checked} 
          indeterminate={indeterminate} 
          onChange={onCheck} 
        />
      </div>
      <div className="flex items-center gap-1 cursor-pointer hover:text-gray-600 transition-colors pl-[36px]">
        ID <ChevronUpDownIcon className="h-3 w-3" />
      </div>
      <div className="flex items-center gap-1 cursor-pointer hover:text-gray-600 transition-colors">
        OWNER <ChevronUpDownIcon className="h-3 w-3" />
      </div>
      <div className="text-right flex items-center justify-end gap-1 cursor-pointer hover:text-gray-600 transition-colors">
        TOT. PKGS <ChevronUpDownIcon className="h-3 w-3" />
      </div>
      <div className="text-right flex items-center justify-end gap-1 cursor-pointer hover:text-gray-600 transition-colors">
        TOT. CU. FT <ChevronUpDownIcon className="h-3 w-3" />
      </div>
      <div className="text-right flex items-center justify-end gap-1 cursor-pointer hover:text-gray-600 transition-colors">
        TOT. FREIGHT <ChevronUpDownIcon className="h-3 w-3" />
      </div>
      <div className="text-right flex items-center justify-end gap-1 cursor-pointer hover:text-gray-600 transition-colors">
        INV. TOTAL <ChevronUpDownIcon className="h-3 w-3" />
      </div>
      <div className="text-center flex items-center justify-center gap-1 cursor-pointer hover:text-gray-600 transition-colors">
        FILE <ChevronUpDownIcon className="h-3 w-3" />
      </div>
      <div className="text-center flex items-center justify-center gap-1 cursor-pointer hover:text-gray-600 transition-colors">
        STATUS <ChevronUpDownIcon className="h-3 w-3" />
      </div>
    </div>
  )
}
