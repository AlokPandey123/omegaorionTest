export interface Employee {
  id: number;
  name: string;
  role: string;
  image: string;
  department?: string;
  email?: string;
  phone?: string;
  status?: "active" | "on-leave" | "inactive";
}

interface Props {
  employee: Employee;
}

export default function EmployeeCard({ employee }: Props) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition">
      <div className="flex flex-col items-center text-center">
        <img
          src={employee.image}
          alt={employee.name}
          className="w-24 h-24 rounded-full object-cover mb-4"
        />

        <h3 className="font-semibold text-lg">{employee.name}</h3>
        <p className="text-gray-500 text-sm">{employee.role}</p>

        <div className="flex gap-2 mt-3">
          <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
          <span className="w-3 h-3 bg-green-400 rounded-full"></span>
          <span className="w-3 h-3 bg-blue-400 rounded-full"></span>
          <span className="w-3 h-3 bg-orange-400 rounded-full"></span>
        </div>
      </div>
    </div>
  );
}
