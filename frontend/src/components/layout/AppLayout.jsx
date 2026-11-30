export default function AppLayout({ children }) {
  return (
    <main className="flex min-h-screen flex-col bg-slate-950">
      {children}
    </main>
  )
}
