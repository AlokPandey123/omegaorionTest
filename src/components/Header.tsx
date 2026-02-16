// Header.tsx
import {  Clock, ChevronLeft, Pencil, Mail } from "lucide-react";

interface Props {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
}

export default function Header({ title, subtitle, showBack = false, onBack }: Props) {
  return (
    <div className="bg-white px-6 md:px-8 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100">
      
      {/* Left - Breadcrumb / Title */}
      <div className="flex items-center gap-3">
        {showBack && (
          <button 
            onClick={onBack}
            className="text-gray-500 hover:text-gray-800 transition p-1 -ml-1"
          >
            <ChevronLeft size={24} />
          </button>
        )}
        <div>
          <h2 className="font-semibold text-xl text-gray-900">{title}</h2>
          {subtitle && (
            <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>

      {/* Right - Actions + User */}
      <div className="flex items-center gap-4 md:gap-6 w-full sm:w-auto justify-between sm:justify-end">
        
        {/* Quick indicators (from screenshot) */}
        <div className="flex items-center gap-5 text-sm text-gray-600">
          <span>MST</span>
          <div className="flex items-center gap-1.5">
            <Clock size={16} />
            <span>02:03:02</span>
          </div>
          <button className="text-gray-500 hover:text-gray-800">
            <Pencil size={16} />
          </button>
          <button className="text-gray-500 hover:text-gray-800 relative">
            <Mail size={18} />
          </button>
        </div>

        {/* Separator */}
        <div className="hidden sm:block w-px h-8 bg-gray-200" />

        {/* User */}
        <div className="flex items-center gap-3">
          <img
            src="https://i.pravatar.cc/150?img=68"
            alt="User"
            className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-100"
          />
          <div className="hidden md:block">
            <p className="text-sm font-medium text-gray-900 leading-tight">
              Robert Fox
            </p>
            <p className="text-xs text-gray-500 leading-tight">Admin</p>
          </div>
        </div>
      </div>
    </div>
  );
}