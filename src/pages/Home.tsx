import ShipmentTabs from '../components/Tabs/ShipmentTabs'
import DateBreadcrumb from '../components/Breadcrumb/DateBreadcrumb'
import ShipmentTable from '../components/Shipments/ShipmentTable'
import UploadStatusList from '../components/Status/UploadStatusList'

export default function Home() {
  return (
    <>
      <ShipmentTabs />
      <div className="flex flex-col gap-4">
        <DateBreadcrumb />
      </div>
      <ShipmentTable />
        <UploadStatusList />
    </>
  )
}
