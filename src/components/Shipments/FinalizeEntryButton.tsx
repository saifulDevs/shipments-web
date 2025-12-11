import { CheckIcon } from '@heroicons/react/24/solid'

export default function FinalizeEntryButton() {
  return (
    <button
      type="button"
      className="inline-flex items-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
    >
      Finalize Entry
      <CheckIcon className="-mr-0.5 h-6 w-6 text-gray-400" aria-hidden="true" />
    </button>
  )
}
