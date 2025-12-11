import { useState } from 'react'
import ShipmentTabs from '~/components/Tabs/ShipmentTabs'
import DateBreadcrumb from '~/components/Breadcrumb/DateBreadcrumb'
import ShipmentTable from '~/components/Shipments/ShipmentTable'
import UploadStatusList from '~/components/Status/UploadStatusList'
import EntryDetailsPanel from '~/components/Details/EntryDetailsPanel'
import {ChevronRightIcon,  ChevronLeftIcon } from '@heroicons/react/24/outline'
import SuccessListIcon from '~/components/Iocns/SuccessListIcon'


const mockData = [
  { id: '89012', owner: 'Amazon Inc.', pkgs: 12, cuFt: 125.5, freight: '$450.00', total: '$1,250.00', status: 'Submitted' },
  { id: '89013', owner: 'Google LLC', pkgs: 5, cuFt: 45.2, freight: '$120.00', total: '$540.00', status: 'Ready' },
  { id: '89014', owner: 'Facebook', pkgs: 8, cuFt: 89.0, freight: '$320.00', total: '$980.00', status: 'Failed' },
  { id: '89015', owner: 'Netflix', pkgs: 15, cuFt: 210.0, freight: '$600.00', total: '$1,800.00', status: 'Submitted' },
  { id: '89016', owner: 'Apple', pkgs: 3, cuFt: 25.0, freight: '$80.00', total: '$250.00', status: 'Ready' },
] as const

export default function Home() {
  const [selectedId, setSelectedId] = useState<string>(mockData[0].id)
  const [checkedIds, setCheckedIds] = useState<Set<string>>(new Set())
  const selectedShipment = mockData.find(s => s.id === selectedId) || mockData[0]

  const handleCheck = (id: string) => {
    const newChecked = new Set(checkedIds)
    if (newChecked.has(id)) {
      newChecked.delete(id)
    } else {
      newChecked.add(id)
    }
    setCheckedIds(newChecked)
  }

  const handleCheckAll = (checked: boolean) => {
    if (checked) {
      setCheckedIds(new Set(mockData.map(d => d.id)))
    } else {
      setCheckedIds(new Set())
    }
  }

  return (
    <div className="pt-14 pb-20 px-4 md:px-8 max-w-[1400px] mx-auto ">
         {/* Middle Bar (Title & Actions) */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between px-4 md:px-8 py-4 md:py-0 md:h-20 border-gray-100 max-w-[1400px] w-full mx-auto gap-4 md:gap-0">
        <div className="flex items-center gap-4">
          <button className="rounded-full border border-gray-200 p-2 hover:bg-gray-50 hover:border-gray-300 transition-all group">
            <ChevronLeftIcon className="h-4 w-4 text-gray-400 group-hover:text-gray-600" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Anguilla shipments</h1>
        </div>

        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
          <button className="flex justify-center items-center gap-2 px-5 py-2.5 text-sm font-bold text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm">
            <SuccessListIcon className="h-4 w-4" />
            Upload files
          </button>
          
          <button className="flex justify-center items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 active:scale-[0.98]">
            Finalize all entries
            <span className="ml-1"><ChevronRightIcon className="h-4 w-4" /></span>
          </button>
        </div>
      </div>
          <div className="mb-10 w-full border-t border-b border-gray-100 py-3">
            <ShipmentTabs />
          </div>
      <div className="flex relative flex-col xl:flex-row gap-12 items-start">
        {/* Main Content */}
   
          
          <div className="flex flex-col gap-8 flex-1">
             <DateBreadcrumb />
          
             <ShipmentTable 
               data={mockData} 
               selectedId={selectedId} 
               onSelect={setSelectedId}
               checkedIds={checkedIds}
               onCheck={handleCheck}
               onCheckAll={handleCheckAll}
             />
      <UploadStatusList />
        </div>

        {/* Right Sidebar */}
        <div className="w-full xl:w-auto xl:sticky xl:top-44">
          <EntryDetailsPanel shipment={selectedShipment} />
        </div>
      </div>

    </div>
  )
}
