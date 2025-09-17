import { useState } from 'react'
import DashboardCard from './DashboardCard'
import CostBreakdownTable from './CostBreakdownTable'
import TimeSeriesChart from './TimeSeriesChart'
import { DollarSign, TrendingDown, TrendingUp, Zap, Server, Database, AlertTriangle } from 'lucide-react'

// Mock cost data
const mockCostData = [
  { timestamp: 'Jan', compute: 3200, storage: 800, network: 400, database: 1200 },
  { timestamp: 'Feb', compute: 3100, storage: 850, network: 380, database: 1100 },
  { timestamp: 'Mar', compute: 3400, storage: 820, network: 420, database: 1300 },
  { timestamp: 'Apr', compute: 2900, storage: 790, network: 390, database: 1150 },
  { timestamp: 'May', compute: 3300, storage: 880, network: 450, database: 1250 },
  { timestamp: 'Jun', compute: 3000, storage: 840, network: 400, database: 1200 },
]

const mockResourceOptimizations = [
  {
    id: 'opt-001',
    resourceId: 'i-1234567890abcdef0',
    resourceName: 'Payment API Server',
    resourceType: 'EC2 Instance',
    currentCost: 450,
    optimizedCost: 320,
    savings: 130,
    savingsPercentage: 28.9,
    recommendation: 'Right-size from m5.xlarge to m5.large',
    sloImpact: 'No impact - Current utilization 45%',
    status: 'pending',
    confidence: 95,
    autoApplyable: true
  },
  {
    id: 'opt-002',
    resourceId: 'rds-cluster-001',
    resourceName: 'User Database Cluster',
    resourceType: 'RDS Cluster',
    currentCost: 1200,
    optimizedCost: 950,
    savings: 250,
    savingsPercentage: 20.8,
    recommendation: 'Switch to Aurora Serverless v2 with auto-scaling',
    sloImpact: 'Improved - Better scaling during peak hours',
    status: 'pending',
    confidence: 87,
    autoApplyable: false
  },
  {
    id: 'opt-003',
    resourceId: 'vol-0123456789abcdef0',
    resourceName: 'Cache Storage Volume',
    resourceType: 'EBS Volume',
    currentCost: 180,
    optimizedCost: 90,
    savings: 90,
    savingsPercentage: 50,
    recommendation: 'Convert to gp3 and reduce size by 40%',
    sloImpact: 'No impact - Currently 30% utilized',
    status: 'applied',
    confidence: 92,
    autoApplyable: true
  },
  {
    id: 'opt-004',
    resourceId: 'elb-loadbalancer-001',
    resourceName: 'API Load Balancer',
    resourceType: 'Load Balancer',
    currentCost: 300,
    optimizedCost: 200,
    savings: 100,
    savingsPercentage: 33.3,
    recommendation: 'Consolidate with Application Load Balancer',
    sloImpact: 'No impact - Sufficient capacity',
    status: 'reviewing',
    confidence: 78,
    autoApplyable: false
  }
]

const mockSLOCostMapping = [
  {
    service: 'Payment API',
    sloTarget: 99.9,
    sloActual: 99.95,
    monthlyCost: 2400,
    costPerNine: 800,
    efficiency: 'Optimal',
    recommendation: 'Well-optimized for SLO target'
  },
  {
    service: 'User Database',
    sloTarget: 99.5,
    sloActual: 99.2,
    monthlyCost: 1800,
    costPerNine: 450,
    efficiency: 'Over-provisioned',
    recommendation: 'Consider reducing redundancy'
  },
  {
    service: 'Order Service',
    sloTarget: 99.8,
    sloActual: 99.8,
    monthlyCost: 1200,
    costPerNine: 300,
    efficiency: 'Optimal',
    recommendation: 'Maintain current configuration'
  },
  {
    service: 'Notification Service',
    sloTarget: 99.0,
    sloActual: 97.1,
    monthlyCost: 800,
    costPerNine: 200,
    efficiency: 'Under-performing',
    recommendation: 'Increase resources to meet SLO'
  }
]

function CostOptimization() {
  const [selectedTimeRange, setSelectedTimeRange] = useState('6m')
  const [selectedOptimization, setSelectedOptimization] = useState(null)
  const [autoApplyEnabled, setAutoApplyEnabled] = useState(false)

  const totalMonthlyCost = mockSLOCostMapping.reduce((sum, item) => sum + item.monthlyCost, 0)
  const totalPotentialSavings = mockResourceOptimizations
    .filter(opt => opt.status === 'pending')
    .reduce((sum, opt) => sum + opt.savings, 0)
  const appliedSavings = mockResourceOptimizations
    .filter(opt => opt.status === 'applied')
    .reduce((sum, opt) => sum + opt.savings, 0)

  const handleApplyOptimization = (optimization) => {
    console.log('Applying optimization:', optimization.id)
    // In real app, this would trigger the automated remediation API
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'text-yellow-600 bg-yellow-100'
      case 'applied': return 'text-green-600 bg-green-100'
      case 'reviewing': return 'text-blue-600 bg-blue-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getEfficiencyColor = (efficiency) => {
    switch (efficiency) {
      case 'Optimal': return 'text-green-600 bg-green-100'
      case 'Over-provisioned': return 'text-yellow-600 bg-yellow-100'
      case 'Under-performing': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary">Cost Optimization</h1>
          <p className="text-text-secondary">AI-driven cost analysis and automated remediation</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={autoApplyEnabled}
              onChange={(e) => setAutoApplyEnabled(e.target.checked)}
              className="rounded border-gray-300 text-primary focus:ring-primary"
            />
            <span className="text-sm text-text-primary">Auto-apply safe optimizations</span>
          </label>
          
          <select 
            value={selectedTimeRange}
            onChange={(e) => setSelectedTimeRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="1m">Last Month</option>
            <option value="3m">Last 3 Months</option>
            <option value="6m">Last 6 Months</option>
            <option value="1y">Last Year</option>
          </select>
        </div>
      </div>

      {/* Cost Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard variant="elevated">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Monthly Cost</p>
              <p className="text-2xl font-semibold text-text-primary">${totalMonthlyCost.toLocaleString()}</p>
              <div className="flex items-center mt-1">
                <TrendingUp className="h-4 w-4 text-danger mr-1" />
                <span className="text-sm text-danger">+5% from last month</span>
              </div>
            </div>
            <DollarSign className="h-8 w-8 text-primary" />
          </div>
        </DashboardCard>

        <DashboardCard variant="elevated">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Potential Savings</p>
              <p className="text-2xl font-semibold text-text-primary">${totalPotentialSavings}</p>
              <div className="flex items-center mt-1">
                <Zap className="h-4 w-4 text-accent mr-1" />
                <span className="text-sm text-accent">AI-identified opportunities</span>
              </div>
            </div>
            <TrendingDown className="h-8 w-8 text-accent" />
          </div>
        </DashboardCard>

        <DashboardCard variant="elevated">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Applied Savings</p>
              <p className="text-2xl font-semibold text-text-primary">${appliedSavings}</p>
              <div className="flex items-center mt-1">
                <TrendingDown className="h-4 w-4 text-success mr-1" />
                <span className="text-sm text-success">This month</span>
              </div>
            </div>
            <div className="h-8 w-8 bg-success rounded-full flex items-center justify-center">
              <DollarSign className="h-5 w-5 text-white" />
            </div>
          </div>
        </DashboardCard>

        <DashboardCard variant="elevated">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Efficiency Score</p>
              <p className="text-2xl font-semibold text-text-primary">87%</p>
              <div className="flex items-center mt-1">
                <TrendingUp className="h-4 w-4 text-success mr-1" />
                <span className="text-sm text-success">+3% improvement</span>
              </div>
            </div>
            <Zap className="h-8 w-8 text-accent" />
          </div>
        </DashboardCard>
      </div>

      {/* Cost Trends and SLO Mapping */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cost Trends Chart */}
        <DashboardCard>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-text-primary">Cost Trends by Category</h3>
            <TimeSeriesChart 
              data={mockCostData}
              variant="active"
              height={300}
            />
          </div>
        </DashboardCard>

        {/* SLO-Cost Allocation */}
        <DashboardCard>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-text-primary">SLO-Driven Cost Allocation</h3>
            <CostBreakdownTable data={mockSLOCostMapping} variant="slos" />
          </div>
        </DashboardCard>
      </div>

      {/* Resource Optimization Recommendations */}
      <DashboardCard>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-text-primary">Resource Optimization Recommendations</h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-text-secondary">AI Confidence:</span>
              <div className="flex space-x-1">
                {[95, 87, 92, 78].map((confidence, index) => (
                  <div key={index} className="h-2 w-8 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-yellow-400 to-green-500"
                      style={{ width: `${confidence}%` }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-text-primary">Resource</th>
                  <th className="text-left py-3 px-4 font-semibold text-text-primary">Current Cost</th>
                  <th className="text-left py-3 px-4 font-semibold text-text-primary">Optimized Cost</th>
                  <th className="text-left py-3 px-4 font-semibold text-text-primary">Savings</th>
                  <th className="text-left py-3 px-4 font-semibold text-text-primary">Recommendation</th>
                  <th className="text-left py-3 px-4 font-semibold text-text-primary">SLO Impact</th>
                  <th className="text-left py-3 px-4 font-semibold text-text-primary">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-text-primary">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockResourceOptimizations.map((opt) => (
                  <tr key={opt.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-text-primary">{opt.resourceName}</p>
                        <p className="text-sm text-text-secondary">{opt.resourceType}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-text-primary">${opt.currentCost}/mo</td>
                    <td className="py-3 px-4 text-text-primary">${opt.optimizedCost}/mo</td>
                    <td className="py-3 px-4">
                      <div>
                        <span className="font-medium text-success">${opt.savings}</span>
                        <span className="text-sm text-text-secondary ml-1">({opt.savingsPercentage}%)</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <p className="text-sm text-text-primary">{opt.recommendation}</p>
                    </td>
                    <td className="py-3 px-4">
                      <p className="text-sm text-text-secondary">{opt.sloImpact}</p>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(opt.status)}`}>
                        {opt.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {opt.status === 'pending' && (
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleApplyOptimization(opt)}
                            disabled={!opt.autoApplyable && !autoApplyEnabled}
                            className="px-3 py-1 bg-primary text-white text-xs rounded hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {opt.autoApplyable ? 'Auto-Apply' : 'Review'}
                          </button>
                          <button className="px-3 py-1 border border-gray-300 text-text-primary text-xs rounded hover:bg-gray-50">
                            Details
                          </button>
                        </div>
                      )}
                      {opt.status === 'applied' && (
                        <span className="text-xs text-success">✓ Applied</span>
                      )}
                      {opt.status === 'reviewing' && (
                        <span className="text-xs text-blue-600">Under Review</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </DashboardCard>

      {/* SLO-Cost Efficiency Table */}
      <DashboardCard>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-text-primary">SLO Performance vs Cost Efficiency</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-text-primary">Service</th>
                  <th className="text-left py-3 px-4 font-semibold text-text-primary">SLO Target</th>
                  <th className="text-left py-3 px-4 font-semibold text-text-primary">SLO Actual</th>
                  <th className="text-left py-3 px-4 font-semibold text-text-primary">Monthly Cost</th>
                  <th className="text-left py-3 px-4 font-semibold text-text-primary">Cost per 9</th>
                  <th className="text-left py-3 px-4 font-semibold text-text-primary">Efficiency</th>
                  <th className="text-left py-3 px-4 font-semibold text-text-primary">Recommendation</th>
                </tr>
              </thead>
              <tbody>
                {mockSLOCostMapping.map((item, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium text-text-primary">{item.service}</td>
                    <td className="py-3 px-4 text-text-primary">{item.sloTarget}%</td>
                    <td className="py-3 px-4">
                      <span className={`font-medium ${
                        item.sloActual >= item.sloTarget ? 'text-success' : 'text-danger'
                      }`}>
                        {item.sloActual}%
                      </span>
                    </td>
                    <td className="py-3 px-4 text-text-primary">${item.monthlyCost.toLocaleString()}</td>
                    <td className="py-3 px-4 text-text-primary">${item.costPerNine}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getEfficiencyColor(item.efficiency)}`}>
                        {item.efficiency}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-text-secondary">{item.recommendation}</td>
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

export default CostOptimization