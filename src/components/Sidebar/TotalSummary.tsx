export default function TotalSummary() {
  return (
    <div className="space-y-3 pt-4 border-t border-gray-100">
      <div className="grid grid-cols-2 items-center gap-4">
        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">TOTAL (XCD)</span>
        <div className="bg-gray-50 rounded-md py-2 px-3 text-right">
            <span className="text-sm font-medium text-gray-500">68.25</span>
        </div>
      </div>
      <div className="grid grid-cols-2 items-center gap-4">
        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">TOTAL (USD)</span>
        <div className="bg-gray-50 rounded-md py-2 px-3 text-right">
            <span className="text-sm font-medium text-gray-500">25.00</span>
        </div>
      </div>
    </div>
  )
}
