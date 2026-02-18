export default function Field({ label, id, children, className = '' }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-sm text-gray-400 font-medium">
          {label}
        </label>
      )}
      {children}
    </div>
  )
}

export function Input({ id, className = '', ...props }) {
  return (
    <input
      id={id}
      className={`w-full rounded-xl bg-navy border border-navy-muted text-gray-200 placeholder-gray-500 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-emerald-muted/50 focus:border-emerald-muted transition-all duration-150 ${className}`}
      {...props}
    />
  )
}

export function Textarea({ id, className = '', ...props }) {
  return (
    <textarea
      id={id}
      className={`w-full rounded-xl bg-navy border border-navy-muted text-gray-200 placeholder-gray-500 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-emerald-muted/50 focus:border-emerald-muted transition-all duration-150 resize-none min-h-[100px] ${className}`}
      {...props}
    />
  )
}

export function Select({ id, options, value, onChange, className = '', ...props }) {
  return (
    <select
      id={id}
      value={value}
      onChange={onChange}
      className={`w-full rounded-xl bg-navy border border-navy-muted text-gray-200 px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-emerald-muted/50 focus:border-emerald-muted transition-all duration-150 ${className}`}
      {...props}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  )
}
