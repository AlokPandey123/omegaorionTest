import type { LucideIcon } from "lucide-react";

interface Props {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: string;
  bgColor: string;
}

export default function StatsCard({ title, value, icon: Icon, color, bgColor }: Props) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-xs font-medium uppercase tracking-wide">
            {title}
          </p>
          <h2 className="text-2xl font-bold mt-1.5 text-gray-900">{value}</h2>
        </div>
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center ${bgColor}`}
        >
          <Icon size={20} className={color} />
        </div>
      </div>
    </div>
  );
}
