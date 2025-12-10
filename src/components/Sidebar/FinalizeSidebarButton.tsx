import { AdjustmentsHorizontalIcon } from '@heroicons/react/24/outline'

export default function FinalizeSidebarButton() {
  return (
    <button
      type="button"
      className="w-full flex items-center justify-between rounded-lg bg-white px-4 py-3 text-sm font-bold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 transition-all"
    >
      Finalize Entry
      <AdjustmentsHorizontalIcon className="h-5 w-5 text-gray-400" />
    </button>
  )
}
