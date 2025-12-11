import { ChevronLeftIcon, ChevronRightIcon, ChevronDownIcon } from '@heroicons/react/20/solid'

export default function Pagination() {
  return (
    <div className="flex items-center justify-between border-t border-gray-100 bg-white px-8 py-4">
      <div className="flex items-center gap-2">
        <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Dense</span>
        <div className="group relative inline-flex w-11 shrink-0 rounded-full bg-gray-200 p-0.5 inset-ring inset-ring-gray-900/5 outline-offset-2 outline-indigo-600 transition-colors duration-200 ease-in-out has-checked:bg-indigo-600 has-focus-visible:outline-2 dark:bg-white/5 dark:inset-ring-white/10 dark:outline-indigo-500 dark:has-checked:bg-indigo-500">
      <span className="size-5 rounded-full bg-white shadow-xs ring-1 ring-gray-900/5 transition-transform duration-200 ease-in-out group-has-checked:translate-x-5" />
      <input
        name="setting"
        type="checkbox"
        aria-label="Use setting"
        className="absolute inset-0 appearance-none focus:outline-hidden"
      />
    </div>
       
      </div>

      <div className='flex items-center gap-2'>
         <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">ROWS PER PAGE:</span>
        <div className="flex items-center gap-1">
          <span className="text-xs font-bold text-gray-900">5</span>
          <ChevronDownIcon className="h-3 w-3 text-gray-400" />
        </div>

      <div className="flex items-center gap-6">
        <span className="text-[10px] font-bold text-gray-500">1-5 of 24</span>
        <div className="flex items-center gap-4">
          <button className="text-gray-400 hover:text-gray-600 disabled:opacity-50">
            <ChevronLeftIcon className="h-4 w-4" />
          </button>
          <button className="text-gray-400 hover:text-gray-600 disabled:opacity-50">
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
      </div>
    </div>
  )
}
