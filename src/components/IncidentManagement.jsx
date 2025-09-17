import { useState } from 'react'
import DashboardCard from './DashboardCard'
import AlertNotification from './AlertNotification'
import { AlertTriangle, Clock, CheckCircle, User, Calendar, TrendingDown, Search, Filter } from 'lucide-react'

// Mock incidents data
const mockIncidents = [
  {
    id: 'INC-001',
    title: 'Payment API Response Time Spike',
    service: 'Payment API',
    severity: 'critical',
    status: 'investigating',
    startTime: '2024-01-15T14:30:00Z',
    detectedBy: 'Automated Anomaly Detection',
    assignedTo: 'John Smith',
    rootCause: 'Database connection pool exhaustion due to increased load',
    aiAnalysis: 'AI detected a 300% increase in response time correlating with database connection errors. Root cause identified as insufficient connection pool size during peak traffic.',
    affectedUsers: 1250,
    businessImpact: 'High - Payment processing delays affecting customer transactions',
    timeline: [
      { time: '14:30', event: 'Anomaly detected by AI monitoring', type: 'detection' },
      { time: '14:32', event: 'Incident created and team notified', type: 'notification' },
      { time: '14:35', event: 'Initial investigation started', type: 'investigation' },
      { time: '14:45', event: 'Root cause identified by automated RCA', type: 'analysis' },
      { time: '15:00', event: 'Database connection pool increased', type: 'action' }
    ]
  },
  {
    id: 'INC-002',
    title: 'User Database Memory Warning',
    service: 'User Database',
    severity: 'warning',
    status: 'monitoring',
    startTime: '2024-01-15T12:15:00Z',
    detectedBy: 'SLO Monitoring',
    assignedTo: 'Sarah Johnson',
    rootCause: 'Gradual memory leak in user session management',
    aiAnalysis: 'Pattern analysis shows gradual memory increase over 3 days. Correlation with user session creation suggests memory leak in session cleanup process.',
    affectedUsers: 0,
    businessImpact: 'Low - Preventive monitoring, no user impact yet',
    timeline: [
      { time: '12:15', event: 'Memory usage threshold exceeded', type: 'detection' },
      { time: '12:20', event: 'Alert escalated to team', type: 'notification' },
      { time: '12:30', event: 'Memory leak pattern confirmed', type: 'analysis' },
      { time: '13:00', event: 'Temporary mitigation applied', type: 'action' }
    ]
  },
  {
    id: 'INC-003',
    title: 'Notification Service Outage',
    service: 'Notification Service',
    severity: 'critical',
    status: 'resolved',
    startTime: '2024-01-14T09:20:00Z',
    endTime: '2024-01-14T10:45:00Z',
    detectedBy: 'Health Check Failure',
    assignedTo: 'Mike Chen',
    rootCause: 'Configuration error in load balancer after deployment',
    aiAnalysis: 'Automated analysis correlated deployment timestamp with service failures. Load balancer configuration mismatch identified as root cause.',
    affectedUsers: 3400,
    businessImpact: 'High - Customer notifications not being delivered',
    resolution: 'Load balancer configuration corrected, service restored',
    timeline: [
      { time: '09:20', event: 'Service health check failures', type: 'detection' },
      { time: '09:22', event: 'Incident declared, team notified', type: 'notification' },
      { time: '09:30', event: 'Deployment correlation identified', type: 'analysis' },
      { time: '10:15', event: 'Configuration fix deployed', type: 'action' },
      { time: '10:45', event: 'Service restored, incident resolved', type: 'resolution' }
    ]
  }
]

const severityConfig = {
  critical: { color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' },
  warning: { color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200' },
  info: { color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' }
}

const statusConfig = {
  investigating: { color: 'text-orange-600', bg: 'bg-orange-100' },
  monitoring: { color: 'text-blue-600', bg: 'bg-blue-100' },
  resolved: { color: 'text-green-600', bg: 'bg-green-100' }
}

function IncidentManagement() {
  const [selectedIncident, setSelectedIncident] = useState(mockIncidents[0])
  const [filterSeverity, setFilterSeverity] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredIncidents = mockIncidents.filter(incident => {
    const matchesSearch = incident.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.service.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSeverity = filterSeverity === 'all' || incident.severity === filterSeverity
    const matchesStatus = filterStatus === 'all' || incident.status === filterStatus
    
    return matchesSearch && matchesSeverity && matchesStatus
  })

  const formatDuration = (startTime, endTime) => {
    const start = new Date(startTime)
    const end = endTime ? new Date(endTime) : new Date()
    const diffMinutes = Math.floor((end - start) / (1000 * 60))
    
    if (diffMinutes < 60) return `${diffMinutes}m`
    const hours = Math.floor(diffMinutes / 60)
    const minutes = diffMinutes % 60
    return `${hours}h ${minutes}m`
  }

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical':
        return <AlertTriangle className="h-5 w-5 text-red-600" />
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      default:
        return <AlertTriangle className="h-5 w-5 text-blue-600" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary">Incident Management</h1>
          <p className="text-text-secondary">Automated detection, analysis, and resolution tracking</p>
        </div>
        
        <button className="px-4 py-2 bg-primary text-white rounded-md text-sm hover:bg-primary/90 transition-colors">
          Create Incident
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard variant="elevated">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Active Incidents</p>
              <p className="text-2xl font-semibold text-text-primary">2</p>
              <div className="flex items-center mt-1">
                <TrendingDown className="h-4 w-4 text-success mr-1" />
                <span className="text-sm text-success">-1 from yesterday</span>
              </div>
            </div>
            <AlertTriangle className="h-8 w-8 text-warning" />
          </div>
        </DashboardCard>

        <DashboardCard variant="elevated">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">MTTR</p>
              <p className="text-2xl font-semibold text-text-primary">1h 25m</p>
              <div className="flex items-center mt-1">
                <TrendingDown className="h-4 w-4 text-success mr-1" />
                <span className="text-sm text-success">-15min improvement</span>
              </div>
            </div>
            <Clock className="h-8 w-8 text-primary" />
          </div>
        </DashboardCard>

        <DashboardCard variant="elevated">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Auto-Resolved</p>
              <p className="text-2xl font-semibold text-text-primary">78%</p>
              <div className="flex items-center mt-1">
                <CheckCircle className="h-4 w-4 text-success mr-1" />
                <span className="text-sm text-success">AI-driven resolution</span>
              </div>
            </div>
            <CheckCircle className="h-8 w-8 text-success" />
          </div>
        </DashboardCard>

        <DashboardCard variant="elevated">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Prevention Rate</p>
              <p className="text-2xl font-semibold text-text-primary">85%</p>
              <div className="flex items-center mt-1">
                <CheckCircle className="h-4 w-4 text-success mr-1" />
                <span className="text-sm text-success">Proactive detection</span>
              </div>
            </div>
            <div className="h-8 w-8 bg-accent rounded-full flex items-center justify-center">
              <CheckCircle className="h-5 w-5 text-white" />
            </div>
          </div>
        </DashboardCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Incident List */}
        <div className="lg:col-span-1">
          <DashboardCard>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-text-primary">Active Incidents</h3>
                <Filter className="h-5 w-5 text-text-secondary" />
              </div>
              
              {/* Search and Filters */}
              <div className="space-y-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
                  <input
                    type="text"
                    placeholder="Search incidents..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                
                <div className="flex space-x-2">
                  <select 
                    value={filterSeverity}
                    onChange={(e) => setFilterSeverity(e.target.value)}
                    className="px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="all">All Severities</option>
                    <option value="critical">Critical</option>
                    <option value="warning">Warning</option>
                    <option value="info">Info</option>
                  </select>
                  
                  <select 
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="all">All Status</option>
                    <option value="investigating">Investigating</option>
                    <option value="monitoring">Monitoring</option>
                    <option value="resolved">Resolved</option>
                  </select>
                </div>
              </div>
              
              {/* Incident List */}
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {filteredIncidents.map((incident) => (
                  <div
                    key={incident.id}
                    onClick={() => setSelectedIncident(incident)}
                    className={`p-3 rounded-lg border cursor-pointer transition-all hover:shadow-sm ${
                      selectedIncident.id === incident.id 
                        ? 'ring-2 ring-primary border-primary' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      {getSeverityIcon(incident.severity)}
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-text-primary text-sm truncate">{incident.title}</p>
                        <p className="text-xs text-text-secondary">{incident.service}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusConfig[incident.status]?.color} ${statusConfig[incident.status]?.bg}`}>
                            {incident.status}
                          </span>
                          <span className="text-xs text-text-secondary">
                            {formatDuration(incident.startTime, incident.endTime)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </DashboardCard>
        </div>

        {/* Incident Details */}
        <div className="lg:col-span-2 space-y-6">
          {selectedIncident && (
            <>
              {/* Incident Overview */}
              <DashboardCard>
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-text-primary">{selectedIncident.title}</h3>
                      <p className="text-text-secondary">{selectedIncident.id}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getSeverityIcon(selectedIncident.severity)}
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusConfig[selectedIncident.status]?.color} ${statusConfig[selectedIncident.status]?.bg}`}>
                        {selectedIncident.status}
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-text-secondary">Duration</p>
                      <p className="font-semibold text-text-primary">
                        {formatDuration(selectedIncident.startTime, selectedIncident.endTime)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary">Affected Users</p>
                      <p className="font-semibold text-text-primary">{selectedIncident.affectedUsers.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary">Detected By</p>
                      <p className="font-semibold text-text-primary">{selectedIncident.detectedBy}</p>
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary">Assigned To</p>
                      <div className="flex items-center">
                        <User className="h-4 w-4 text-text-secondary mr-1" />
                        <span className="font-semibold text-text-primary text-sm">{selectedIncident.assignedTo}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-sm text-text-secondary mb-2">Business Impact</p>
                    <p className="text-text-primary">{selectedIncident.businessImpact}</p>
                  </div>
                </div>
              </DashboardCard>

              {/* AI Root Cause Analysis */}
              <DashboardCard>
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-text-primary">AI-Powered Root Cause Analysis</h3>
                  
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center">
                        <AlertTriangle className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <h4 className="font-medium text-blue-900">Identified Root Cause</h4>
                        <p className="text-blue-800 mt-1">{selectedIncident.rootCause}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-medium text-text-primary mb-2">AI Analysis</h4>
                    <p className="text-text-secondary text-sm">{selectedIncident.aiAnalysis}</p>
                  </div>
                  
                  {selectedIncident.resolution && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <h4 className="font-medium text-green-900">Resolution</h4>
                          <p className="text-green-800 mt-1">{selectedIncident.resolution}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </DashboardCard>

              {/* Timeline */}
              <DashboardCard>
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-text-primary">Incident Timeline</h3>
                  
                  <div className="space-y-4">
                    {selectedIncident.timeline.map((event, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="flex flex-col items-center">
                          <div className={`h-3 w-3 rounded-full ${
                            event.type === 'detection' ? 'bg-yellow-500' :
                            event.type === 'notification' ? 'bg-blue-500' :
                            event.type === 'analysis' ? 'bg-purple-500' :
                            event.type === 'action' ? 'bg-orange-500' :
                            'bg-green-500'
                          }`} />
                          {index < selectedIncident.timeline.length - 1 && (
                            <div className="h-6 w-px bg-gray-300 mt-1" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium text-text-primary">{event.time}</span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              event.type === 'detection' ? 'bg-yellow-100 text-yellow-800' :
                              event.type === 'notification' ? 'bg-blue-100 text-blue-800' :
                              event.type === 'analysis' ? 'bg-purple-100 text-purple-800' :
                              event.type === 'action' ? 'bg-orange-100 text-orange-800' :
                              'bg-green-100 text-green-800'
                            }`}>
                              {event.type}
                            </span>
                          </div>
                          <p className="text-sm text-text-secondary mt-1">{event.event}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </DashboardCard>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default IncidentManagement