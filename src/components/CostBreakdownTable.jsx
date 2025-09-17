function CostBreakdownTable({ data, variant = 'resources' }) {
  if (variant === 'slos') {
    return (
      <div className="space-y-4 max-h-80 overflow-y-auto">
        {data.map((item, index) => (
          <div key={index} className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-text-primary">{item.service}</h4>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                item.efficiency === 'Optimal' ? 'bg-green-100 text-green-800' :
                item.efficiency === 'Over-provisioned' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {item.efficiency}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-text-secondary">SLO Performance</p>
                <p className="font-medium text-text-primary">
                  {item.sloActual}% / {item.sloTarget}%
                </p>
              </div>
              <div>
                <p className="text-text-secondary">Monthly Cost</p>
                <p className="font-medium text-text-primary">${item.monthlyCost.toLocaleString()}</p>
              </div>
            </div>
            
            <div className="mt-2">
              <p className="text-xs text-text-secondary">{item.recommendation}</p>
            </div>
          </div>
        ))}
      </div>
    )
  }
  
  // Default resources variant
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-2 font-medium text-text-primary">Resource</th>
            <th className="text-left py-2 font-medium text-text-primary">Cost</th>
            <th className="text-left py-2 font-medium text-text-primary">Utilization</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index} className="border-b border-gray-100">
              <td className="py-2 text-text-primary">{item.name}</td>
              <td className="py-2 text-text-primary">${item.cost}</td>
              <td className="py-2 text-text-secondary">{item.utilization}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default CostBreakdownTable