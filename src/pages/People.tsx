import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, Grid3X3, List, Plus } from "lucide-react";
import MainLayout from "../layout/MainLayout";
import EmployeeCard from "../components/EmployeeCard";
import type { Employee } from "../components/EmployeeCard";
import AddEmployeeModal from "../components/AddEmployeeModal";
import FilterModal from "../components/FilterModal";
import { employees as initialEmployees } from "../data/dummyData";

interface Props {
  onNavigate: (page: string) => void;
}

export default function People({ onNavigate }: Props) {
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [employeeList, setEmployeeList] = useState<Employee[]>(initialEmployees);

  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);

  // Filter states
  const [filterDepartments, setFilterDepartments] = useState<string[]>([]);
  const [filterRoles, setFilterRoles] = useState<string[]>([]);
  const [filterStatus, setFilterStatus] = useState("");

  // Derive unique departments & roles from current list
  const allDepartments = useMemo(
    () => [...new Set(employeeList.map((e) => e.department).filter(Boolean))] as string[],
    [employeeList]
  );
  const allRoles = useMemo(
    () => [...new Set(employeeList.map((e) => e.role).filter(Boolean))] as string[],
    [employeeList]
  );

  // Filtered + searched list
  const filtered = useMemo(() => {
    return employeeList.filter((emp) => {
      // Search
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        emp.name.toLowerCase().includes(q) ||
        emp.role.toLowerCase().includes(q) ||
        (emp.department?.toLowerCase().includes(q) ?? false) ||
        (emp.email?.toLowerCase().includes(q) ?? false);

      // Department filter
      const matchesDept =
        filterDepartments.length === 0 ||
        (emp.department && filterDepartments.includes(emp.department));

      // Role filter
      const matchesRole =
        filterRoles.length === 0 || filterRoles.includes(emp.role);

      // Status filter
      const matchesStatus = !filterStatus || emp.status === filterStatus;

      return matchesSearch && matchesDept && matchesRole && matchesStatus;
    });
  }, [employeeList, search, filterDepartments, filterRoles, filterStatus]);

  const handleAddEmployee = (employee: Employee) => {
    setEmployeeList((prev) => [...prev, employee]);
  };

  const handleResetFilters = () => {
    setFilterDepartments([]);
    setFilterRoles([]);
    setFilterStatus("");
  };

  const activeFilterCount =
    filterDepartments.length + filterRoles.length + (filterStatus ? 1 : 0);

  const nextId =
    employeeList.length > 0
      ? Math.max(...employeeList.map((e) => e.id)) + 1
      : 1;

  return (
    <MainLayout
      active="people"
      onNavigate={onNavigate}
      title="People"
      subtitle="Manage your team members"
    >
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        {/* Left side */}
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-semibold text-gray-800">
            All Employees
          </h3>
          <span className="bg-[#3F3A36] text-white text-xs font-bold px-2.5 py-1 rounded-full">
            {filtered.length}
          </span>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Search */}
          <div className="relative flex-1 sm:flex-none">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search employees..."
              className="pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-[#3F3A36]/20 focus:border-[#3F3A36]/40 transition"
            />
          </div>

          {/* Filter */}
          <button
            onClick={() => setShowFilterModal(true)}
            className="relative flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition cursor-pointer"
          >
            <SlidersHorizontal size={16} />
            <span className="hidden sm:inline">Filter</span>
            {activeFilterCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#3F3A36] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* View toggle */}
          <div className="flex bg-white border border-gray-200 rounded-xl overflow-hidden">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2.5 transition cursor-pointer ${
                viewMode === "grid"
                  ? "bg-[#3F3A36] text-white"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <Grid3X3 size={16} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2.5 transition cursor-pointer ${
                viewMode === "list"
                  ? "bg-[#3F3A36] text-white"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <List size={16} />
            </button>
          </div>

          {/* Add Employee */}
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#3F3A36] text-white rounded-xl text-sm font-medium hover:bg-[#2d2924] transition shadow-sm cursor-pointer"
          >
            <Plus size={16} />
            <span className="hidden sm:inline">Add Employee</span>
          </button>
        </div>
      </div>

      {/* Employee Grid */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((emp) => (
            <EmployeeCard key={emp.id} employee={emp} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Employee
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((emp) => (
                <tr
                  key={emp.id}
                  className="border-b border-gray-50 hover:bg-gray-50/50 transition"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={emp.image}
                        alt={emp.name}
                        className="w-9 h-9 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {emp.name}
                        </p>
                        <p className="text-xs text-gray-400">{emp.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {emp.department}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {emp.role}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                        emp.status === "active"
                          ? "bg-green-100 text-green-700"
                          : emp.status === "on-leave"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {emp.status === "active"
                        ? "Active"
                        : emp.status === "on-leave"
                          ? "On Leave"
                          : "Inactive"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-400 text-lg">No employees found</p>
          <p className="text-gray-300 text-sm mt-1">
            Try adjusting your search or filters
          </p>
          {activeFilterCount > 0 && (
            <button
              onClick={handleResetFilters}
              className="mt-4 text-sm text-[#3F3A36] font-medium hover:underline"
            >
              Clear all filters
            </button>
          )}
        </div>
      )}

      {/* Modals */}
      <AddEmployeeModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddEmployee}
        nextId={nextId}
      />

      <FilterModal
        open={showFilterModal}
        onClose={() => setShowFilterModal(false)}
        departments={allDepartments}
        roles={allRoles}
        selectedDepartments={filterDepartments}
        selectedRoles={filterRoles}
        selectedStatus={filterStatus}
        onDepartmentsChange={setFilterDepartments}
        onRolesChange={setFilterRoles}
        onStatusChange={setFilterStatus}
        onReset={handleResetFilters}
      />
    </MainLayout>
  );
}
