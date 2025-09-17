import { 
  LayoutDashboard, 
  Server, 
  AlertTriangle, 
  DollarSign, 
  Settings,
  X 
} from 'lucide-react'

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'services', label: 'Service Monitoring', icon: Server },
  { id: 'incidents', label: 'Incident Management', icon: AlertTriangle },
  { id: 'costs', label: 'Cost Optimization', icon: DollarSign },
  { id: 'settings', label: 'Settings', icon: Settings },
]

function Sidebar({ activeView, onViewChange, isOpen, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside 
        className={`fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-surface shadow-lg z-50 transform transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-4 h-full flex flex-col">
          {/* Close button for mobile */}
          <button
            onClick={onClose}
            className="lg:hidden self-end p-2 rounded-md hover:bg-gray-100 transition-colors mb-4"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Navigation */}
          <nav className="flex-1">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon
                const isActive = activeView === item.id
                
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        onViewChange(item.id)
                        onClose()
                      }}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-md text-left transition-colors ${
                        isActive 
                          ? 'bg-primary text-white' 
                          : 'text-text-secondary hover:bg-gray-100 hover:text-text-primary'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Bottom section */}
          <div className="border-t border-gray-200 pt-4">
            <div className="text-sm text-text-secondary">
              <p className="font-medium">Current Plan</p>
              <p>Enterprise</p>
              <p className="text-xs mt-1">14 services monitored</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar