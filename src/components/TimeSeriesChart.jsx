import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'

const variantConfigs = {
  active: {
    strokeColor: '#3b82f6',
    fillColor: '#3b82f6',
    opacity: 0.3
  },
  historical: {
    strokeColor: '#6b7280',
    fillColor: '#6b7280',
    opacity: 0.2
  },
  anomalies: {
    strokeColor: '#ef4444',
    fillColor: '#ef4444',
    opacity: 0.3
  }
}

function TimeSeriesChart({ data, variant = 'active', height = 250, showArea = true }) {
  const config = variantConfigs[variant]
  
  if (showArea) {
    return (
      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="timestamp" 
              stroke="#6b7280"
              fontSize={12}
            />
            <YAxis 
              stroke="#6b7280"
              fontSize={12}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              }}
            />
            <Area
              type="monotone"
              dataKey="cpu"
              stroke={config.strokeColor}
              fill={config.fillColor}
              fillOpacity={config.opacity}
              strokeWidth={2}
              name="CPU %"
            />
            <Area
              type="monotone"
              dataKey="memory"
              stroke="#10b981"
              fill="#10b981"
              fillOpacity={0.2}
              strokeWidth={2}
              name="Memory %"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    )
  }

  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="timestamp" 
            stroke="#6b7280"
            fontSize={12}
          />
          <YAxis 
            stroke="#6b7280"
            fontSize={12}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
            }}
          />
          <Line
            type="monotone"
            dataKey="cpu"
            stroke={config.strokeColor}
            strokeWidth={2}
            dot={{ fill: config.strokeColor, strokeWidth: 2, r: 4 }}
            name="CPU %"
          />
          <Line
            type="monotone"
            dataKey="memory"
            stroke="#10b981"
            strokeWidth={2}
            dot={{ fill: "#10b981", strokeWidth: 2, r: 4 }}
            name="Memory %"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default TimeSeriesChart