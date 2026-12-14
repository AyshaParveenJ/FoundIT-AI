
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen w-full flex bg-[#F7F8FC]">

      {/* Fixed sidebar */}
      <aside className="w-[260px] min-w-[260px] min-h-screen">
        <Sidebar />
      </aside>

      {/* Main application area */}
      <div className="flex-1 min-w-0 flex flex-col">

        {/* Top header */}
        <Header />

        {/* Page content */}
        <main className="w-full flex-1 p-8 lg:p-10">
          <div className="w-full max-w-[1400px] mx-auto">
            {children}
          </div>
        </main>

      </div>
    </div>
  )
}
