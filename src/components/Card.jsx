export default function Card({ children, className = '', 'data-style': dataStyle, ...props }) {
  return (
    <div
      data-style={dataStyle}
      className={`rounded-[20px] bg-navy-light border border-navy-muted/50 p-5 transition-[border-color] duration-200 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
