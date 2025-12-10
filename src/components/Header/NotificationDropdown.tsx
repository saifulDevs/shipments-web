import { Fragment } from 'react'
import { Menu, MenuButton, MenuItem, MenuItems, Transition } from '@headlessui/react'
import { CheckCircleIcon, ExclamationCircleIcon, InformationCircleIcon } from '@heroicons/react/24/solid'

const notifications = [
  {
    id: 1,
    title: 'Shipment #12345 Delivered',
    description: 'The shipment has been successfully delivered to the destination.',
    time: '2 hours ago',
    type: 'success',
  },
  {
    id: 2,
    title: 'New Order Received',
    description: 'You have received a new order from Client X.',
    time: '4 hours ago',
    type: 'info',
  },
  {
    id: 3,
    title: 'Payment Failed',
    description: 'Payment for order #98765 could not be processed.',
    time: '1 day ago',
    type: 'error',
  },
  {
    id: 4,
    title: 'System Maintenance',
    description: 'Scheduled maintenance will occur on Sunday at 2 AM.',
    time: '2 days ago',
    type: 'warning',
  },
]

const getIcon = (type: string) => {
  switch (type) {
    case 'success':
      return <CheckCircleIcon className="h-5 w-5 text-green-500" />
    case 'error':
      return <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
    case 'warning':
      return <ExclamationCircleIcon className="h-5 w-5 text-yellow-500" />
    default:
      return <InformationCircleIcon className="h-5 w-5 text-blue-500" />
  }
}

export default function NotificationDropdown() {
  return (
    <Menu as="div" className="relative">
      <MenuButton className="relative inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-900 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">12</span>
        <span>Notifications</span>
      </MenuButton>

      <Transition
        as={Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <MenuItems className="absolute right-0 z-50 mt-2 w-80 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
          <div className="px-4 py-3 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-gray-900">Notifications</h3>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {notifications.map((notification) => (
              <MenuItem key={notification.id}>
                {({ active }) => (
                  <a
                    href="#"
                    className={`${
                      active ? 'bg-gray-50' : ''
                    } block px-4 py-3 border-b border-gray-50 last:border-0`}
                  >
                    <div className="flex justify-start gap-3">
                      <div className="flex-shrink-0 mt-0.5">
                        {getIcon(notification.type)}
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-medium text-gray-900">{notification.title}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{notification.description}</p>
                        <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
                      </div>
                    </div>
                  </a>
                )}
              </MenuItem>
            ))}
          </div>
          <div className="px-4 py-2 border-t border-gray-100 bg-gray-50">
            <a href="#" className="text-xs font-medium text-indigo-600 hover:text-indigo-500 block text-center">
              View all notifications
            </a>
          </div>
        </MenuItems>
      </Transition>
    </Menu>
  )
}
