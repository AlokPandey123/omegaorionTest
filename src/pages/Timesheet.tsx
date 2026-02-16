import {
  Clock,
  Timer,
  TrendingUp,
  Zap,
  CalendarDays,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Download,
} from "lucide-react";
import MainLayout from "../layout/MainLayout";
import StatsCard from "../components/StatsCard";
import TimesheetTable from "../components/TimesheetTable";

interface Props {
  onNavigate: (page: string) => void;
}

export default function Timesheet({ onNavigate }: Props) {
  return (
    <MainLayout
      active="timesheet"
      onNavigate={onNavigate}
      title="Timesheet"
      subtitle="Track team working hours"
    >
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-semibold text-gray-800">
            Overview
          </h3>
          <span className="text-sm text-gray-400">February 2026</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Date nav */}
          <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-xl px-1 py-1">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition">
              <ChevronLeft size={16} className="text-gray-500" />
            </button>
            <span className="text-sm font-medium text-gray-700 px-3">
              Feb 10 - Feb 16
            </span>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition">
              <ChevronRight size={16} className="text-gray-500" />
            </button>
          </div>

          {/* Export */}
          <button className="flex items-center gap-2 px-4 py-2.5 bg-[#3F3A36] text-white rounded-xl text-sm font-medium hover:bg-[#2d2924] transition shadow-sm">
            <Download size={16} />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        <StatsCard
          title="Total Hours"
          value="169"
          icon={Clock}
          color="text-blue-600"
          bgColor="bg-blue-50"
        />
        <StatsCard
          title="Regular"
          value="142"
          icon={Timer}
          color="text-green-600"
          bgColor="bg-green-50"
        />
        <StatsCard
          title="Overtime"
          value="20"
          icon={TrendingUp}
          color="text-orange-600"
          bgColor="bg-orange-50"
        />
        <StatsCard
          title="OT2"
          value="4"
          icon={Zap}
          color="text-purple-600"
          bgColor="bg-purple-50"
        />
        <StatsCard
          title="Holiday"
          value="3"
          icon={CalendarDays}
          color="text-cyan-600"
          bgColor="bg-cyan-50"
        />
        <StatsCard
          title="Anomalies"
          value="2"
          icon={AlertTriangle}
          color="text-red-600"
          bgColor="bg-red-50"
        />
      </div>

      {/* Table */}
      <TimesheetTable />
    </MainLayout>
  );
}
