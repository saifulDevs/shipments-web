import SearchBar from './SearchBar'
import AssignDropdown from './AssignDropdown'
import FinalizeEntryButton from './FinalizeEntryButton'
import TableHeader from './TableHeader'
import ShipmentRow from './ShipmentRow'
import Pagination from './Pagination'

interface ShipmentTableProps {
  data: ReadonlyArray<{
    id: string
    owner: string
    pkgs: number
    cuFt: number
    freight: string
    total: string
    status: 'Submitted' | 'Ready' | 'Failed'
  }>
  selectedId: string
  onSelect: (id: string) => void
  checkedIds: Set<string>
  onCheck: (id: string) => void
  onCheckAll: (checked: boolean) => void
}

export default function ShipmentTable({ data, selectedId, onSelect, checkedIds, onCheck, onCheckAll }: ShipmentTableProps) {
  const allChecked = data.length > 0 && checkedIds.size === data.length
  const isIndeterminate = checkedIds.size > 0 && checkedIds.size < data.length
  return (
    <div className="bg-white rounded-2xl  border border-gray-100/50 p-8 space-y-6 ">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <SearchBar />
          <AssignDropdown />
        </div>
        <div className="flex items-center gap-4">
          <FinalizeEntryButton />
        </div>
      </div>

      {/* Table */}
      <div className="border border-gray-100 rounded-xl overflow-hidden overflow-x-auto">
        <TableHeader 
          checked={allChecked}
          indeterminate={isIndeterminate}
          onCheck={onCheckAll}
        />
        <div className="divide-y divide-gray-100 bg-white">
          {data.map((row) => (
            <ShipmentRow 
              key={row.id} 
              {...row} 
              selected={row.id === selectedId}
              onSelect={() => onSelect(row.id)}
              checked={checkedIds.has(row.id)}
              onCheck={() => onCheck(row.id)}
            />
          ))}
        </div>
        <Pagination />
      </div>
    </div>
  )
}
