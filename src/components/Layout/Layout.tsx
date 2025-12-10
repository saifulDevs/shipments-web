import type { ReactNode } from 'react'
import Header from '../Header/Header'
import EntrySidebar from '../Sidebar/EntrySidebar'
import UploadStatusList from '../Status/UploadStatusList'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      
      <div className="flex flex-1 pt-28 max-w-7xl w-full mx-auto">
        {/* Main Content */}
        <main className="flex-1 px-8 py-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto space-y-6">
            {children}
          </div>
        </main>

        {/* Right Sidebar */}
        <aside className="hidden lg:block">
          <EntrySidebar />
        </aside>
    
      </div>

      {/* Floating Status List */}
    </div>
  )
}
