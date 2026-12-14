
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Search,
  PlusCircle,
  Sparkles,
  ClipboardList,
  Package,
  Settings,
  HelpCircle,
  MapPin,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Explore Items", path: "/explore", icon: Search },
  { name: "Report an Item", path: "/report", icon: PlusCircle },
  { name: "Smart Matches", path: "/matches", icon: Sparkles },
  { name: "My Reports", path: "/my-reports", icon: ClipboardList },
];

export default function Sidebar() {
  return (
    <aside className="w-full h-full min-h-screen bg-[#17152B] text-white flex flex-col px-5 py-8">
      <div className="flex items-center gap-3 mb-12 px-2">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center">
          <Package size={24} />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight">FoundIt</h1>
          <p className="text-xs text-violet-300">Smart Lost & Found</p>
        </div>
      </div>

      <p className="text-xs uppercase tracking-widest text-gray-500 px-3 mb-4">
        Workspace
      </p>

      <nav className="flex flex-col gap-3">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-violet-600 text-white shadow-lg shadow-violet-950/30"
                    : "text-gray-400 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto space-y-2">
        <div className="rounded-2xl bg-white/5 p-4 mb-5">
          <div className="flex items-center gap-2 text-violet-300 mb-2">
            <MapPin size={17} />
            <span className="text-xs font-semibold">Our mission</span>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">
            Helping people reconnect with the things that matter.
          </p>
        </div>

        <button className="flex items-center gap-3 px-4 py-3 text-sm text-gray-400 hover:text-white">
          <HelpCircle size={18} /> Help & Support
        </button>

        <button className="flex items-center gap-3 px-4 py-3 text-sm text-gray-400 hover:text-white">
          <Settings size={18} /> Settings
        </button>
      </div>
    </aside>
  );
}