import { useState } from 'react'
import DashboardCard from './DashboardCard'
import TimeSeriesChart from './TimeSeriesChart'
import { Server, Activity, TrendingUp, AlertTriangle, CheckCircle, Settings } from 'lucide-react'

// Mock data for service monitoring
const mockServices = [
  {
    id: 'svc-001',
    name: 'Payment API',
    status: 'healthy',
    slo: 99.9,
    uptime: '99.95%',
    responseTime: '120ms',
    errorRate: '0.01%',
    throughput: '1,250 req/min',
    lastIncident: '7 days ago',
    owner: 'Backend Team',
    criticality: 'Critical'
  },
  {
    id: 'svc-002',
    name: 'User Database',
    status: 'warning',
    slo: 99.2,
    uptime: '99.89%',
    responseTime: '340ms',
    errorRate: '0.05%',
    throughput: '850 req/min',
    lastIncident: '2 hours ago',
    owner: 'Data Team',
    criticality: 'High'
  },
  {
    id: 'svc-003',
    name: 'Order Service',
    status: 'healthy',
    slo: 99.8,
    uptime: '99.91%',
    responseTime: '95ms',
    errorRate: '0.02%',
    throughput: '2,100 req/min',
    lastIncident: '3 days ago',
    owner: 'Commerce Team',
    criticality: 'Critical'
  },
  {
    id: 'svc-004',
    name: 'Notification Service',
    status: 'critical',
    slo: 97.1,
    uptime: '98.12%',
    responseTime: '2.1s',
    errorRate: '1.2%',
    throughput: '450 req/min',
    lastIncident: '15 minutes ago',
    owner: 'Platform Team',
    criticality: 'Medium'
  }
]

const mockMetricsData = [
  { timestamp: '00:00', responseTime: 120, errorRate: 0.01, throughput: 1250 },
  { timestamp: '04:00', responseTime: 135, errorRate: 0.02, throughput: 1180 },
  { timestamp: '08:00', responseTime: 180, errorRate: 0.05, throughput: 2100 },
  { timestamp: '12:00', responseTime: 165, errorRate: 0.03, throughput: 1850 },
  { timestamp: '16:00', responseTime: 145, errorRate: 0.02, throughput: 1650 },
  { timestamp: '20:00', responseTime: 110, errorRate: 0.01, throughput: 1100 },
]

function ServiceMonitoring() {
  const [selectedService, setSelectedService] = useState(mockServices[0])
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredServices = mockServices.filter(service => 
    filterStatus === 'all' || service.status === filterStatus
  )

  const getStatusIcon = (status) => {
    switch (status) {
      case 'healthy':
        return <CheckCircle className="h-5 w-5 text-success" />
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-warning" />
      case 'critical':
        return <AlertTriangle className="h-5 w-5 text-danger" />
      default:
        return <Server className="h-5 w-5 text-text-secondary" />
    }
  }

  const getCriticalityBadge = (criticality) => {
    const colors = {
      'Critical': 'bg-red-100 text-red-800',
      'High': 'bg-orange-100 text-orange-800',
      'Medium': 'bg-yellow-100 text-yellow-800',
      'Low': 'bg-green-100 text-green-800'
    }
    return colors[criticality] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary">Service Monitoring</h1>
          <p className="text-text-secondary">Real-time performance and health monitoring</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Services</option>
            <option value="healthy">Healthy</option>
            <option value="warning">Warning</option>
            <option value="critical">Critical</option>
          </select>
          
          <button className="px-4 py-2 bg-primary text-white rounded-md text-sm hover:bg-primary/90 transition-colors">
            Add Service
          </button>
        </div>
      </div>

      {/* Service Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredServices.map((service) => (
          <DashboardCard
            key={service.id}
            variant="interactive"
            onClick={() => setSelectedService(service)}
            className={`${selectedService.id === service.id ? 'ring-2 ring-primary' : ''}`}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-text-primary">{service.name}</h3>
                  <p className="text-sm text-text-secondary">{service.owner}</p>
                </div>
                {getStatusIcon(service.status)}
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">SLO</span>
                  <span className={`text-sm font-medium ${
                    service.slo >= 99.5 ? 'text-success' : 
                    service.slo >= 98 ? 'text-warning' : 'text-danger'
                  }`}>
                    {service.slo}%
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Response Time</span>
                  <span className="text-sm font-medium">{service.responseTime}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Error Rate</span>
                  <span className="text-sm font-medium">{service.errorRate}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCriticalityBadge(service.criticality)}`}>
                  {service.criticality}
                </span>
                <button className="p-1 hover:bg-gray-100 rounded">
                  <Settings className="h-4 w-4 text-text-secondary" />
                </button>
              </div>
            </div>
          </DashboardCard>
        ))}
      </div>

      {/* Detailed View */}
      {selectedService && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Service Details */}
          <DashboardCard>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-text-primary">{selectedService.name}</h3>
                {getStatusIcon(selectedService.status)}
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-text-secondary">Uptime</p>
                  <p className="text-lg font-semibold text-text-primary">{selectedService.uptime}</p>
                </div>
                <div>
                  <p className="text-sm text-text-secondary">Throughput</p>
                  <p className="text-lg font-semibold text-text-primary">{selectedService.throughput}</p>
                </div>
                <div>
                  <p className="text-sm text-text-secondary">Error Rate</p>
                  <p className="text-lg font-semibold text-text-primary">{selectedService.errorRate}</p>
                </div>
                <div>
                  <p className="text-sm text-text-secondary">Last Incident</p>
                  <p className="text-lg font-semibold text-text-primary">{selectedService.lastIncident}</p>
                </div>
              </div>
              
              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-text-secondary">Owner Team</p>
                    <p className="font-medium text-text-primary">{selectedService.owner}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCriticalityBadge(selectedService.criticality)}`}>
                    {selectedService.criticality} Priority
                  </span>
                </div>
              </div>
            </div>
          </DashboardCard>

          {/* Performance Chart */}
          <DashboardCard>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-text-primary">Performance Metrics</h3>
              <TimeSeriesChart 
                data={mockMetricsData}
                variant="active"
                height={300}
              />
            </div>
          </DashboardCard>
        </div>
      )}

      {/* SLO Summary */}
      <DashboardCard>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-text-primary">SLO Performance Summary</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-text-primary">Service</th>
                  <th className="text-left py-3 px-4 font-semibold text-text-primary">Current SLO</th>
                  <th className="text-left py-3 px-4 font-semibold text-text-primary">Target</th>
                  <th className="text-left py-3 px-4 font-semibold text-text-primary">Trend</th>
                  <th className="text-left py-3 px-4 font-semibold text-text-primary">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredServices.map((service) => (
                  <tr key={service.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium text-text-primary">{service.name}</td>
                    <td className="py-3 px-4 text-text-primary">{service.slo}%</td>
                    <td className="py-3 px-4 text-text-secondary">99.5%</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center">
                        {service.slo >= 99.5 ? (
                          <TrendingUp className="h-4 w-4 text-success mr-1" />
                        ) : (
                          <TrendingUp className="h-4 w-4 text-danger mr-1 transform rotate-180" />
                        )}
                        <span className={service.slo >= 99.5 ? 'text-success' : 'text-danger'}>
                          {service.slo >= 99.5 ? '+0.1%' : '-0.3%'}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        service.status === 'healthy' ? 'bg-success/20 text-success' :
                        service.status === 'warning' ? 'bg-warning/20 text-warning' :
                        'bg-danger/20 text-danger'
                      }`}>
                        {service.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </DashboardCard>
    </div>
  )
}

export default ServiceMonitoring