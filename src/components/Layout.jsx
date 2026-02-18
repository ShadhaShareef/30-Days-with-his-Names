export default function Layout({ children }) {
  return (
    <div className="w-full max-w-[480px] mx-auto px-4 py-6 flex flex-col gap-6">
      {children}
    </div>
  )
}
