import { Bars3Icon, ArrowUpTrayIcon, ChevronLeftIcon } from '@heroicons/react/24/outline'
import NotificationDropdown from './NotificationDropdown'



export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 fixed top-0 left-0 right-0 z-40 flex flex-col shadow-sm">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-8 h-12 max-w-7xl w-full mx-auto">
        <div className="flex items-center gap-4">
          <button className="text-gray-400 hover:text-gray-600">
            <Bars3Icon className="h-6 w-6" />
          </button>
          <div className="h-4 w-px bg-gray-200" />
          <span className="text-xs text-gray-500 font-medium">Welcome, Jon!</span>
        </div>
        <div>
          <NotificationDropdown />
        </div>
      </div>

      {/* Middle Bar (Title & Actions) */}
      <div className="flex items-center justify-between px-8 h-16 border-b border-gray-100 max-w-7xl w-full mx-auto">
        <div className="flex items-center gap-3">
          <button className="rounded-full border border-gray-300 p-1 hover:bg-gray-50">
            <ChevronLeftIcon className="h-4 w-4 text-gray-600" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Anguilla shipments</h1>
        </div>

        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <ArrowUpTrayIcon className="h-4 w-4" />
            Upload files
          </button>
          
          <button className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
            Finalize all entries
            <span className="ml-1">→</span>
          </button>
        </div>
      </div>

      {/* Bottom Bar (Tabs) */}
   
    </header>
  )
}
