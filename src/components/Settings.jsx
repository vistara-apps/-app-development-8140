import { useState } from 'react'
import DashboardCard from './DashboardCard'
import { Settings as SettingsIcon, Bell, Shield, Database, Zap, Globe, User, Key } from 'lucide-react'

function Settings() {
  const [activeTab, setActiveTab] = useState('general')
  const [settings, setSettings] = useState({
    // General settings
    organizationName: 'Acme Corp',
    timezone: 'UTC-8',
    theme: 'light',
    
    // Notification settings
    emailNotifications: true,
    slackNotifications: true,
    criticalAlerts: true,
    weeklyReports: true,
    
    // Monitoring settings
    anomalyThreshold: 85,
    sloTarget: 99.5,
    autoRemediation: true,
    costOptimization: true,
    
    // Integration settings
    awsIntegration: true,
    azureIntegration: false,
    gcpIntegration: false,
    prometheusIntegration: true
  })

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  const tabs = [
    { id: 'general', label: 'General', icon: SettingsIcon },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'monitoring', label: 'Monitoring', icon: Database },
    { id: 'integrations', label: 'Integrations', icon: Globe },
    { id: 'security', label: 'Security', icon: Shield },
  ]

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Organization Name
                </label>
                <input
                  type="text"
                  value={settings.organizationName}
                  onChange={(e) => handleSettingChange('organizationName', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Timezone
                </label>
                <select
                  value={settings.timezone}
                  onChange={(e) => handleSettingChange('timezone', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="UTC-8">Pacific Time (UTC-8)</option>
                  <option value="UTC-5">Eastern Time (UTC-5)</option>
                  <option value="UTC+0">UTC</option>
                  <option value="UTC+1">Central European Time (UTC+1)</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Theme
              </label>
              <div className="flex space-x-4">
                {['light', 'dark', 'auto'].map((theme) => (
                  <label key={theme} className="flex items-center">
                    <input
                      type="radio"
                      name="theme"
                      value={theme}
                      checked={settings.theme === theme}
                      onChange={(e) => handleSettingChange('theme', e.target.value)}
                      className="mr-2"
                    />
                    <span className="capitalize">{theme}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )

      case 'notifications':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-text-primary">Notification Preferences</h3>
            
            <div className="space-y-4">
              {[
                { key: 'emailNotifications', label: 'Email Notifications', description: 'Receive alerts and reports via email' },
                { key: 'slackNotifications', label: 'Slack Notifications', description: 'Send alerts to Slack channels' },
                { key: 'criticalAlerts', label: 'Critical Alerts', description: 'Immediate notifications for critical incidents' },
                { key: 'weeklyReports', label: 'Weekly Reports', description: 'Weekly summary of system performance and costs' },
              ].map((setting) => (
                <div key={setting.key} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <p className="font-medium text-text-primary">{setting.label}</p>
                    <p className="text-sm text-text-secondary">{setting.description}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings[setting.key]}
                      onChange={(e) => handleSettingChange(setting.key, e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        )

      case 'monitoring':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-text-primary">Monitoring Configuration</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Anomaly Detection Threshold
                </label>
                <div className="flex items-center space-x-4">
                  <input
                    type="range"
                    min="70"
                    max="95"
                    value={settings.anomalyThreshold}
                    onChange={(e) => handleSettingChange('anomalyThreshold', parseInt(e.target.value))}
                    className="flex-1"
                  />
                  <span className="font-medium text-text-primary">{settings.anomalyThreshold}%</span>
                </div>
                <p className="text-sm text-text-secondary mt-1">
                  Sensitivity level for anomaly detection
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Default SLO Target
                </label>
                <div className="flex items-center space-x-4">
                  <input
                    type="range"
                    min="95"
                    max="99.99"
                    step="0.1"
                    value={settings.sloTarget}
                    onChange={(e) => handleSettingChange('sloTarget', parseFloat(e.target.value))}
                    className="flex-1"
                  />
                  <span className="font-medium text-text-primary">{settings.sloTarget}%</span>
                </div>
              </div>
              
              <div className="space-y-4">
                {[
                  { key: 'autoRemediation', label: 'Auto Remediation', description: 'Automatically apply safe optimizations and fixes' },
                  { key: 'costOptimization', label: 'Cost Optimization', description: 'Enable AI-driven cost optimization recommendations' },
                ].map((setting) => (
                  <div key={setting.key} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <p className="font-medium text-text-primary">{setting.label}</p>
                      <p className="text-sm text-text-secondary">{setting.description}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings[setting.key]}
                        onChange={(e) => handleSettingChange(setting.key, e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case 'integrations':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-text-primary">Cloud Provider Integrations</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { key: 'awsIntegration', label: 'Amazon Web Services', icon: '🟠', connected: settings.awsIntegration },
                { key: 'azureIntegration', label: 'Microsoft Azure', icon: '🔵', connected: settings.azureIntegration },
                { key: 'gcpIntegration', label: 'Google Cloud Platform', icon: '🟡', connected: settings.gcpIntegration },
                { key: 'prometheusIntegration', label: 'Prometheus', icon: '🟥', connected: settings.prometheusIntegration },
              ].map((integration) => (
                <div key={integration.key} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{integration.icon}</span>
                      <div>
                        <p className="font-medium text-text-primary">{integration.label}</p>
                        <p className={`text-sm ${integration.connected ? 'text-success' : 'text-text-secondary'}`}>
                          {integration.connected ? 'Connected' : 'Not connected'}
                        </p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings[integration.key]}
                        onChange={(e) => handleSettingChange(integration.key, e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                  
                  {integration.connected && (
                    <div className="space-y-2">
                      <button className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50">
                        Configure
                      </button>
                    </div>
                  )}
                  
                  {!integration.connected && (
                    <button className="w-full px-3 py-2 text-sm bg-primary text-white rounded-md hover:bg-primary/90">
                      Connect
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )

      case 'security':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-text-primary">Security Settings</h3>
            
            <div className="space-y-6">
              <DashboardCard variant="minimal">
                <div className="flex items-start space-x-4">
                  <Key className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h4 className="font-medium text-text-primary">API Keys</h4>
                    <p className="text-sm text-text-secondary mb-3">Manage API keys for external integrations</p>
                    <button className="px-4 py-2 bg-primary text-white text-sm rounded-md hover:bg-primary/90">
                      Manage API Keys
                    </button>
                  </div>
                </div>
              </DashboardCard>
              
              <DashboardCard variant="minimal">
                <div className="flex items-start space-x-4">
                  <User className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h4 className="font-medium text-text-primary">Access Control</h4>
                    <p className="text-sm text-text-secondary mb-3">Configure user roles and permissions</p>
                    <button className="px-4 py-2 bg-primary text-white text-sm rounded-md hover:bg-primary/90">
                      Manage Users
                    </button>
                  </div>
                </div>
              </DashboardCard>
              
              <DashboardCard variant="minimal">
                <div className="flex items-start space-x-4">
                  <Shield className="h-6 w-6 text-primary mt-1" />
                  <div>
                    <h4 className="font-medium text-text-primary">Security Audit</h4>
                    <p className="text-sm text-text-secondary mb-3">View security logs and audit trail</p>
                    <button className="px-4 py-2 border border-gray-300 text-text-primary text-sm rounded-md hover:bg-gray-50">
                      View Audit Log
                    </button>
                  </div>
                </div>
              </DashboardCard>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-text-primary">Settings</h1>
        <p className="text-text-secondary">Configure your ProactiveOps AI platform</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <DashboardCard>
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-left transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary text-white'
                        : 'text-text-secondary hover:bg-gray-100 hover:text-text-primary'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="text-sm font-medium">{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </DashboardCard>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <DashboardCard>
            {renderTabContent()}
            
            <div className="flex justify-end space-x-4 mt-8 pt-6 border-t border-gray-200">
              <button className="px-4 py-2 border border-gray-300 rounded-md text-text-primary hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors">
                Save Changes
              </button>
            </div>
          </DashboardCard>
        </div>
      </div>
    </div>
  )
}

export default Settings