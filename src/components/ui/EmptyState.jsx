import Button from './Button'

export default function EmptyState({ icon: Icon, title, description, action, actionLabel }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      {Icon && (
        <div className="p-4 bg-cream-200 rounded-full mb-4">
          <Icon size={32} className="text-cafe-300" />
        </div>
      )}
      <h3 className="text-base font-semibold text-cafe-700 mb-1">{title}</h3>
      {description && <p className="text-sm text-cafe-400 mb-5 max-w-xs">{description}</p>}
      {action && actionLabel && (
        <Button onClick={action}>{actionLabel}</Button>
      )}
    </div>
  )
}
