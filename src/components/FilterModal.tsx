import { X } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
  departments: string[];
  roles: string[];
  selectedDepartments: string[];
  selectedRoles: string[];
  selectedStatus: string;
  onDepartmentsChange: (departments: string[]) => void;
  onRolesChange: (roles: string[]) => void;
  onStatusChange: (status: string) => void;
  onReset: () => void;
}

export default function FilterModal({
  open,
  onClose,
  departments,
  roles,
  selectedDepartments,
  selectedRoles,
  selectedStatus,
  onDepartmentsChange,
  onRolesChange,
  onStatusChange,
  onReset,
}: Props) {
  if (!open) return null;

  const toggleDepartment = (dept: string) => {
    if (selectedDepartments.includes(dept)) {
      onDepartmentsChange(selectedDepartments.filter((d) => d !== dept));
    } else {
      onDepartmentsChange([...selectedDepartments, dept]);
    }
  };

  const toggleRole = (role: string) => {
    if (selectedRoles.includes(role)) {
      onRolesChange(selectedRoles.filter((r) => r !== role));
    } else {
      onRolesChange([...selectedRoles, role]);
    }
  };

  const activeFilters =
    selectedDepartments.length + selectedRoles.length + (selectedStatus ? 1 : 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md mx-4 max-h-[85vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
            {activeFilters > 0 && (
              <span className="bg-[#3F3A36] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {activeFilters}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-gray-100 transition text-gray-400 hover:text-gray-600"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Status */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              Status
            </h3>
            <div className="flex flex-wrap gap-2">
              {["", "active", "on-leave", "inactive"].map((s) => (
                <button
                  key={s}
                  onClick={() => onStatusChange(s)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                    selectedStatus === s
                      ? "bg-[#3F3A36] text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {s === "" ? "All" : s === "on-leave" ? "On Leave" : s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Department */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              Department
            </h3>
            <div className="flex flex-wrap gap-2">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => toggleDepartment(dept)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                    selectedDepartments.includes(dept)
                      ? "bg-[#3F3A36] text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          {/* Role */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Role</h3>
            <div className="flex flex-wrap gap-2">
              {roles.map((role) => (
                <button
                  key={role}
                  onClick={() => toggleRole(role)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                    selectedRoles.includes(role)
                      ? "bg-[#3F3A36] text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center px-6 py-4 border-t border-gray-100">
          <button
            onClick={onReset}
            className="text-sm text-gray-500 hover:text-gray-700 font-medium transition"
          >
            Reset All
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-medium text-white bg-[#3F3A36] rounded-xl hover:bg-[#2d2924] transition shadow-sm"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}
