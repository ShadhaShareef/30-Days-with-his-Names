export default function Card({ children, className = '' }) {
  return (
    <div
      className={`rounded-[20px] bg-navy-light border border-navy-muted/50 p-5 transition-[border-color] duration-200 ${className}`}
    >
      {children}
    </div>
  )
}
