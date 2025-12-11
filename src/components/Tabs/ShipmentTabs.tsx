import { Tab, TabGroup, TabList } from '@headlessui/react'
import { PaperAirplaneIcon, GlobeAmericasIcon } from '@heroicons/react/24/outline'

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}

export default function ShipmentTabs() {
  const tabs = [
    { name: 'OCEAN', icon: GlobeAmericasIcon },
    { name: 'AIR', icon: PaperAirplaneIcon },
  ]

  return (
 
      <TabGroup>
        <TabList className="flex gap-3">
          {tabs.map((tab) => (
            <Tab
              key={tab.name}
              className={({ selected }) =>
                classNames(
                  'rounded-full cursor-pointer px-6 py-2.5 text-xs font-bold leading-5 flex items-center justify-center gap-2 transition-all',
                  'focus:outline-none focus:ring-2 focus:ring-blue-500/20',
                  selected
                    ? 'text-blue-600 bg-blue-50 '
                    : ' text-gray-500 border-gray-200 hover:bg-gray-50 hover:text-gray-700'
                )
              }
            >
              <tab.icon className="h-4 w-4" />
              {tab.name}
            </Tab>
          ))}
        </TabList>
      </TabGroup>
  
  )
}
