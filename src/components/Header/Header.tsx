import { Bars3Icon} from '@heroicons/react/24/outline'
import NotificationDropdown from './NotificationDropdown'



export default function Header() {
  return (
    <header className="z-[2000] bg-white border-b border-gray-100 fixed top-0 left-0  right-0 flex flex-col ">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 md:px-8 h-14 w-full  max-w-[1400px] mx-auto">
        <div className="flex items-center gap-6">
          <button className="text-gray-400 hover:text-gray-900 transition-colors">
            <Bars3Icon className="h-6 w-6" />
          </button>
          <div className="h-4 w-px bg-gray-200" />
          <span className="text-xs text-gray-500 font-bold tracking-wide">Welcome, Jon!</span>
        </div>
        <div>
          <NotificationDropdown />
        </div>
      </div>

   

   
    </header>
  )
}
