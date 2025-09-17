import { useState } from 'react'
import DashboardCard from './DashboardCard'
import TimeSeriesChart from './TimeSeriesChart'
import AlertNotification from './AlertNotification'
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Server, DollarSign } from 'lucide-react'

// Mock data
const mockMetrics = [
  { timestamp: '00:00', cpu: 45, memory: 67, requests: 1200 },
  { timestamp: '04:00', cpu: 52, memory: 71, requests: 1350 },
  { timestamp: '08:00', cpu: 78, memory: 85, requests: 2100 },
  { timestamp: '12:00', cpu: 65, memory: 79, requests: 1800 },
  { timestamp: '16:00', cpu: 58, memory: 73, requests: 1650 },
  { timestamp: '20:00', cpu: 42, memory: 65, requests: 1100 },
]

const mockAlerts = [
  {
    id: 1,
    type: 'critical',
    service: 'Payment API',
    message: 'Anomaly detected: Response time increased by 300%',
    timestamp: '2 minutes ago',
    status: 'active'
  },
  {
    id: 2,
    type: 'warning',
    service: 'User Database',
    message: 'Memory usage approaching 85% threshold',
    timestamp: '15 minutes ago',
    status: 'active'
  },
  {
    id: 3,
    type: 'info',
    service: 'Cache Service',
    message: 'Automated scaling completed successfully',
    timestamp: '1 hour ago',
    status: 'resolved'
  }
]

const mockServices = [
  { name: 'Payment API', status: 'healthy', slo: 99.9, cost: 2400, anomalies: 0 },
  { name: 'User Database', status: 'warning', slo: 99.2, cost: 1800, anomalies: 1 },
  { name: 'Order Service', status: 'healthy', slo: 99.8, cost: 1200, anomalies: 0 },
  { name: 'Notification Service', status: 'critical', slo: 97.1, cost: 800, anomalies: 3 },
]

function Dashboard() {
  const [timeRange, setTimeRange] = useState('24h')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary">Operations Dashboard</h1>
          <p className="text-text-secondary">Real-time monitoring and proactive insights</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="1h">Last Hour</option>
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard variant="elevated">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Active Services</p>
              <p className="text-2xl font-semibold text-text-primary">14</p>
              <div className="flex items-center mt-1">
                <CheckCircle className="h-4 w-4 text-success mr-1" />
                <span className="text-sm text-success">12 healthy</span>
              </div>
            </div>
            <Server className="h-8 w-8 text-primary" />
          </div>
        </DashboardCard>

        <DashboardCard variant="elevated">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Active Incidents</p>
              <p className="text-2xl font-semibold text-text-primary">3</p>
              <div className="flex items-center mt-1">
                <TrendingDown className="h-4 w-4 text-success mr-1" />
                <span className="text-sm text-success">-2 from yesterday</span>
              </div>
            </div>
            <AlertTriangle className="h-8 w-8 text-warning" />
          </div>
        </DashboardCard>

        <DashboardCard variant="elevated">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Monthly Cost</p>
              <p className="text-2xl font-semibold text-text-primary">$8,400</p>
              <div className="flex items-center mt-1">
                <TrendingUp className="h-4 w-4 text-danger mr-1" />
                <span className="text-sm text-danger">+5% from last month</span>
              </div>
            </div>
            <DollarSign className="h-8 w-8 text-accent" />
          </div>
        </DashboardCard>

        <DashboardCard variant="elevated">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">SLO Compliance</p>
              <p className="text-2xl font-semibold text-text-primary">98.9%</p>
              <div className="flex items-center mt-1">
                <CheckCircle className="h-4 w-4 text-success mr-1" />
                <span className="text-sm text-success">Above target</span>
              </div>
            </div>
            <div className="h-8 w-8 bg-success rounded-full flex items-center justify-center">
              <CheckCircle className="h-5 w-5 text-white" />
            </div>
          </div>
        </DashboardCard>
      </div>

      {/* Charts and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Performance Chart */}
        <DashboardCard>
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-text-primary">System Performance</h3>
            <p className="text-text-secondary text-sm">CPU and Memory utilization trends</p>
          </div>
          <TimeSeriesChart 
            data={mockMetrics}
            variant="active"
            height={300}
          />
        </DashboardCard>

        {/* Recent Alerts */}
        <DashboardCard>
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-text-primary">Recent Alerts</h3>
            <p className="text-text-secondary text-sm">Proactive anomaly detection</p>
          </div>
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {mockAlerts.map((alert) => (
              <AlertNotification key={alert.id} alert={alert} />
            ))}
          </div>
        </DashboardCard>
      </div>

      {/* Service Overview */}
      <DashboardCard>
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Service Overview</h3>
          <p className="text-text-secondary text-sm">Current status and performance metrics</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-text-primary">Service</th>
                <th className="text-left py-3 px-4 font-semibold text-text-primary">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-text-primary">SLO</th>
                <th className="text-left py-3 px-4 font-semibold text-text-primary">Monthly Cost</th>
                <th className="text-left py-3 px-4 font-semibold text-text-primary">Anomalies</th>
              </tr>
            </thead>
            <tbody>
              {mockServices.map((service, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-text-primary">{service.name}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      service.status === 'healthy' ? 'bg-success/20 text-success' :
                      service.status === 'warning' ? 'bg-warning/20 text-warning' :
                      'bg-danger/20 text-danger'
                    }`}>
                      {service.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-text-primary">{service.slo}%</td>
                  <td className="py-3 px-4 text-text-primary">${service.cost.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    {service.anomalies > 0 ? (
                      <span className="text-warning font-medium">{service.anomalies}</span>
                    ) : (
                      <span className="text-success">0</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashboardCard>
    </div>
  )
}

export default Dashboard