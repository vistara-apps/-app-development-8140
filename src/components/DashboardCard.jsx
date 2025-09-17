const variants = {
  minimal: 'bg-surface border border-gray-200',
  elevated: 'bg-surface shadow-md',
  interactive: 'bg-surface shadow-md hover:shadow-lg transition-shadow cursor-pointer'
}

function DashboardCard({ children, variant = 'minimal', className = '', onClick }) {
  const baseClasses = 'rounded-lg p-6'
  const variantClasses = variants[variant] || variants.minimal
  
  const Component = onClick ? 'button' : 'div'
  
  return (
    <Component
      className={`${baseClasses} ${variantClasses} ${className}`}
      onClick={onClick}
    >
      {children}
    </Component>
  )
}

export default DashboardCard