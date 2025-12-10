import SearchBar from './SearchBar'
import AssignDropdown from './AssignDropdown'
import FinalizeEntryButton from './FinalizeEntryButton'
import ShipmentTableWrapper from './ShipmentTableWrapper'
import TableHeader from './TableHeader'
import ShipmentRow from './ShipmentRow'
import DenseToggle from './DenseToggle'
import Pagination from './Pagination'

const mockData = [
  { id: '89012', owner: 'Amazon Inc.', pkgs: 12, cuFt: 125.5, freight: '$450.00', total: '$1,250.00', status: 'Submitted' },
  { id: '89013', owner: 'Google LLC', pkgs: 5, cuFt: 45.2, freight: '$120.00', total: '$540.00', status: 'Ready' },
  { id: '89014', owner: 'Facebook', pkgs: 8, cuFt: 89.0, freight: '$320.00', total: '$980.00', status: 'Failed' },
  { id: '89015', owner: 'Netflix', pkgs: 15, cuFt: 210.0, freight: '$600.00', total: '$1,800.00', status: 'Submitted' },
  { id: '89016', owner: 'Apple', pkgs: 3, cuFt: 25.0, freight: '$80.00', total: '$250.00', status: 'Ready' },
] as const

export default function ShipmentTable() {
  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <SearchBar />
          <AssignDropdown />
        </div>
        <div className="flex items-center gap-4">
          <DenseToggle />
          <FinalizeEntryButton />
        </div>
      </div>

      {/* Table */}
      <ShipmentTableWrapper>
        <TableHeader />
        <div className="divide-y divide-gray-100 bg-white">
          {mockData.map((row) => (
            <ShipmentRow key={row.id} {...row} />
          ))}
        </div>
        <Pagination />
      </ShipmentTableWrapper>
    </div>
  )
}
