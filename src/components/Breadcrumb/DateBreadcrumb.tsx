import { ChevronRightIcon } from '@heroicons/react/20/solid'

export default function DateBreadcrumb() {
  return (
    <nav className="flex" aria-label="Breadcrumb">
      <ol role="list" className="flex items-center space-x-2">
        <li>
          <div className="flex items-center">
            <span className="text-sm font-medium text-gray-900 underline decoration-gray-400 underline-offset-4">Date period</span>
          </div>
        </li>
        <li>
          <div className="flex items-center">
            <ChevronRightIcon className="h-5 w-5 flex-shrink-0 text-gray-400" aria-hidden="true" />
            <div className="ml-2 flex items-center gap-2 text-sm font-medium text-gray-600">
              Aug 25, 2025 - Aug 29, 2025
            </div>
          </div>
        </li>
      </ol>
    </nav>
  )
}
