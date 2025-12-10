import { ChevronUpDownIcon } from '@heroicons/react/20/solid'

export default function TableHeader() {
  return (
    <div className="grid grid-cols-12 gap-4 border-b border-gray-200 bg-white px-6 py-3 text-[10px] font-bold uppercase tracking-wider text-gray-400">
      <div className="col-span-1 flex items-center">
        <input
          type="checkbox"
          className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600"
        />
      </div>
      <div className="col-span-1 flex items-center gap-1 cursor-pointer hover:text-gray-600">
        ID <ChevronUpDownIcon className="h-4 w-4" />
      </div>
      <div className="col-span-2 flex items-center gap-1 cursor-pointer hover:text-gray-600">
        OWNER <ChevronUpDownIcon className="h-4 w-4" />
      </div>
      <div className="col-span-1 text-right flex items-center justify-end gap-1 cursor-pointer hover:text-gray-600">
        TOT. PKGS <ChevronUpDownIcon className="h-4 w-4" />
      </div>
      <div className="col-span-1 text-right flex items-center justify-end gap-1 cursor-pointer hover:text-gray-600">
        TOT. CU. FT <ChevronUpDownIcon className="h-4 w-4" />
      </div>
      <div className="col-span-1 text-right flex items-center justify-end gap-1 cursor-pointer hover:text-gray-600">
        TOT. FREIGHT <ChevronUpDownIcon className="h-4 w-4" />
      </div>
      <div className="col-span-1 text-right flex items-center justify-end gap-1 cursor-pointer hover:text-gray-600">
        INV. TOTAL <ChevronUpDownIcon className="h-4 w-4" />
      </div>
      <div className="col-span-1 text-center flex items-center justify-center gap-1 cursor-pointer hover:text-gray-600">
        FILE <ChevronUpDownIcon className="h-4 w-4" />
      </div>
      <div className="col-span-2 text-center flex items-center justify-center gap-1 cursor-pointer hover:text-gray-600">
        STATUS <ChevronUpDownIcon className="h-4 w-4" />
      </div>
      <div className="col-span-1"></div>
    </div>
  )
}
