
import { TrendingUp } from "lucide-react";

export default function StatCard({
  title,
  value,
  change,
  icon: Icon,
  color,
  bgColor,
}) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center ${bgColor}`}
        >
          <Icon size={23} className={color} />
        </div>

        <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1.5 rounded-full">
          <TrendingUp size={13} />
          {change}
        </span>
      </div>

      <div className="mt-5">
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        <h3 className="text-3xl font-bold text-[#17152B] mt-1">
          {value}
        </h3>
      </div>
    </div>
  );
}
