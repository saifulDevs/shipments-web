import SuccessListIcon from '~/components/Iocns/SuccessListIcon'

interface EntryDetailsPanelProps {
  shipment?: {
    id: string
    owner: string
    total: string
  }
}

export default function EntryDetailsPanel({ shipment }: EntryDetailsPanelProps) {
  if (!shipment) return null

  return (
    <div className="bg-gray-50/50 rounded-2xl border border-gray-100 p-4  w-full max-w-sm relative">
      <div className="mb-8">
        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Entry For</div>
        <h2 className="text-xl font-bold text-gray-900 tracking-tight">{shipment.owner}-{shipment.id}</h2>
      </div>

      <div className="space-y-2">
        {[
          { label: 'ICD Fee', value: '150.00' },
          { label: 'CSF Fee', value: '45.00' },
          { label: 'GDT Fee', value: '25.00' },
          { label: 'Port Fees', value: '80.00' },
        ].map((item) => (
          <div key={item.label} className="flex items-center justify-between group ">
            <label className="text-[10px] pr-2 font-bold text-gray-500 uppercase tracking-widest group-hover:text-gray-700 transition-colors">{item.label}</label>
            <div className="relative w-36">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">$</span>
              <input
                type="text"
                defaultValue={item.value}
                className="w-full pl-8 pr-4 py-2.5 text-right text-gray-700 font-medium bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all"
              />
            </div>
          </div>
        ))}

        <div className="flex items-center justify-between group">
          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest group-hover:text-gray-700 transition-colors">Delivery & Handling</label>
          <div className="relative w-36">
            <input
              type="text"
              defaultValue="25.00"
              className="w-full px-4 py-2.5 text-right text-gray-900 font-bold bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-400 transition-all"
            />
          </div>
        </div>

        <div className="pt-4 pb-2">
          <div className="h-px bg-gray-200" />
        </div>

        <div className="flex items-center justify-between">
          <label className="text-[10px] font-bold text-gray-900 uppercase tracking-widest">Total (XCD)</label>
          <div className="text-lg font-bold text-gray-900">
            {shipment.total.replace('$', '')}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <label className="text-[10px] font-bold text-gray-900 uppercase tracking-widest">Total (USD)</label>
          <div className="text-sm font-bold text-gray-500">
            25.00
          </div>
        </div>
      </div>

      <div className="mt-8">
        <button 
          onClick={() => alert(`Finalizing entry for ${shipment.owner}`)}
          className="w-full flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-gray-900 bg-white border border-gray-900 rounded-xl hover:bg-gray-50 transition-all active:scale-[0.98]"
        >
          Finalize Entry
          <SuccessListIcon className="" />
        </button>
      </div>
      
      {/* Arrow indicator pointing to the panel */}
    
    </div>
  )
}
