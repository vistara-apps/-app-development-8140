import { AlertTriangle, Info, XCircle, CheckCircle, Clock } from 'lucide-react'

const alertConfigs = {
  info: {
    icon: Info,
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    iconColor: 'text-blue-600',
    textColor: 'text-blue-900'
  },
  warning: {
    icon: AlertTriangle,
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-200',
    iconColor: 'text-yellow-600',
    textColor: 'text-yellow-900'
  },
  critical: {
    icon: XCircle,
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    iconColor: 'text-red-600',
    textColor: 'text-red-900'
  }
}

function AlertNotification({ alert }) {
  const config = alertConfigs[alert.type]
  const Icon = config.icon

  return (
    <div className={`p-4 rounded-lg border ${config.bgColor} ${config.borderColor}`}>
      <div className="flex items-start space-x-3">
        <Icon className={`h-5 w-5 ${config.iconColor} mt-0.5`} />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <p className={`text-sm font-medium ${config.textColor}`}>
              {alert.service}
            </p>
            <div className="flex items-center space-x-2">
              {alert.status === 'resolved' && (
                <CheckCircle className="h-4 w-4 text-success" />
              )}
              <span className="text-xs text-text-secondary flex items-center">
                <Clock className="h-3 w-3 mr-1" />
                {alert.timestamp}
              </span>
            </div>
          </div>
          
          <p className={`text-sm ${config.textColor} opacity-90`}>
            {alert.message}
          </p>
          
          {alert.status === 'active' && (
            <div className="mt-2 flex space-x-2">
              <button className="text-xs bg-white px-2 py-1 rounded border hover:bg-gray-50 transition-colors">
                View Details
              </button>
              <button className="text-xs bg-white px-2 py-1 rounded border hover:bg-gray-50 transition-colors">
                Acknowledge
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AlertNotification