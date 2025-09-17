import { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import ServiceMonitoring from './components/ServiceMonitoring'
import IncidentManagement from './components/IncidentManagement'
import CostOptimization from './components/CostOptimization'
import Settings from './components/Settings'

function App() {
  const [activeView, setActiveView] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />
      case 'services':
        return <ServiceMonitoring />
      case 'incidents':
        return <IncidentManagement />
      case 'costs':
        return <CostOptimization />
      case 'settings':
        return <Settings />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header 
        onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        sidebarOpen={sidebarOpen}
      />
      
      <div className="flex">
        <Sidebar 
          activeView={activeView}
          onViewChange={setActiveView}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        
        <main className="flex-1 lg:ml-64 transition-all duration-300">
          <div className="p-4 lg:p-6">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App