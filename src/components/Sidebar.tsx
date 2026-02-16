// Sidebar.tsx
import {
  Home,
  User,
  Users,
  Clock,
  FileText,
  Building2,
  Briefcase,
  Settings,
  ChevronLeft,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

interface NavChild {
  key: string;
  label: string;
  icon?: any;
}

interface NavItem {
  key: string;
  label: string;
  icon: any;
  children?: NavChild[];
}

interface Props {
  active: string; // e.g. "people", "timesheet", "reimbursement", ...
  onNavigate: (page: string) => void;
}

const navStructure: NavItem[] = [
  { key: "home", label: "Home", icon: Home },
  { key: "my-info", label: "My Info", icon: User },
  { key: "people", label: "People", icon: Users },
  {
    key: "team-management",
    label: "Team Management",
    icon: Users,
    children: [
      { key: "timesheet", label: "Timesheet", icon: Clock },
      { key: "reimbursement", label: "Reimbursement", icon: FileText },
      // { key: "project-setup", label: "Project Setup", icon: Building2 },  // sometimes shown outside – adjust as needed
      // { key: "hiring", label: "Hiring", icon: Briefcase },
    ],
  },
  { key: "project-setup", label: "Project Setup", icon: Building2 },
  { key: "hiring", label: "Hiring", icon: Briefcase },
  { key: "report", label: "Report", icon: FileText },
];

export default function Sidebar({ active, onNavigate }: Props) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    "team-management": true, // default open when inside timesheet / reimbursement
  });

  const toggleSection = (key: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const isActive = (key: string) => key === active;

  const isSectionActive = (sectionKey: string) =>
    navStructure
      .find((item) => item.key === sectionKey)
      ?.children?.some((child) => isActive(child.key)) ?? false;

  return (
    <aside className="w-[260px] bg-[#3F3A36] text-white hidden md:flex flex-col min-h-screen py-6 px-4">
      {/* Logo + collapse */}
      <div className="flex items-center justify-between mb-10 px-2">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center">
            <span className="text-[#3F3A36] font-black text-lg">C</span>
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight">CORE</h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-medium mt-0.5">
              HR Management
            </p>
          </div>
        </div>
        <button className="text-white/50 hover:text-white transition">
          <ChevronLeft size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="space-y-1 flex-1">
        {navStructure.map((item) => {
          const isSectionExpanded = expandedSections[item.key] ?? false;
          const hasChildren = !!item.children?.length;
          const sectionIsActive = isSectionActive(item.key);
          const Icon = item.icon;

          return (
            <div key={item.key}>
              <button
                onClick={() => {
                  if (hasChildren) {
                    toggleSection(item.key);
                  } else {
                    onNavigate(item.key);
                  }
                }}
                className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-[15px] font-medium transition-all cursor-pointer ${
                  (isActive(item.key) || sectionIsActive) && !hasChildren
                    ? "bg-white text-[#3F3A36] shadow-md font-semibold"
                    : sectionIsActive || isSectionExpanded
                    ? "bg-white/10 text-white"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={20} strokeWidth={isActive(item.key) || sectionIsActive ? 2.5 : 2} />
                  <span>{item.label}</span>
                </div>

                {hasChildren && (
                  <div className="text-white/60">
                    {isSectionExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                  </div>
                )}
              </button>

              {/* Sub-items */}
              {hasChildren && isSectionExpanded && (
                <div className="mt-1 mb-2 space-y-0.5">
                  {item.children!.map((child) => {
                    const ChildIcon = child.icon;
                    return (
                      <button
                        key={child.key}
                        onClick={() => onNavigate(child.key)}
                        className={`w-full flex items-center gap-3 pl-12 pr-4 py-2.5 rounded-xl text-[14px] font-medium transition-all ${
                          isActive(child.key)
                            ? "bg-white text-[#3F3A36] shadow-sm font-semibold"
                            : "text-white/75 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {ChildIcon && <ChildIcon size={18} />}
                        <span>{child.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="mt-auto pt-6 border-t border-white/10">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[15px] font-medium text-white/80 hover:bg-white/10 hover:text-white transition-all cursor-pointer">
          <Settings size={20} />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
}