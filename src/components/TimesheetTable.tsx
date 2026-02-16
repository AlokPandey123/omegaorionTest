import { timesheetData } from "../data/dummyData";

const statusStyles = {
  approved: "bg-green-100 text-green-700",
  pending: "bg-yellow-100 text-yellow-700",
  rejected: "bg-red-100 text-red-700",
};

export default function TimesheetTable() {
  return (
    <div className="bg-white rounded-2xl overflow-x-auto shadow-sm border border-gray-100">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-gray-100">
            <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Employee
            </th>
            <th className="px-4 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Date
            </th>
            <th className="px-4 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Clock In
            </th>
            <th className="px-4 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Clock Out
            </th>
            <th className="px-4 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Total
            </th>
            <th className="px-4 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Regular
            </th>
            <th className="px-4 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Overtime
            </th>
            <th className="px-4 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              OT2
            </th>
            <th className="px-4 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Holiday
            </th>
            <th className="px-4 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {timesheetData.map((row, index) => (
            <tr
              key={index}
              className="border-b border-gray-50 hover:bg-gray-50/50 transition"
            >
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <img
                    src={row.avatar}
                    alt={row.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="text-sm font-medium text-gray-900">
                    {row.name}
                  </span>
                </div>
              </td>
              <td className="px-4 py-4 text-sm text-gray-600">{row.date}</td>
              <td className="px-4 py-4 text-sm text-gray-600">{row.clockIn}</td>
              <td className="px-4 py-4 text-sm text-gray-600">
                {row.clockOut}
              </td>
              <td className="px-4 py-4 text-sm font-semibold text-gray-900">
                {row.total}
              </td>
              <td className="px-4 py-4 text-sm text-gray-600">
                {row.regular}
              </td>
              <td className="px-4 py-4 text-sm text-gray-600">
                {row.overtime}
              </td>
              <td className="px-4 py-4 text-sm text-gray-600">{row.ot2}</td>
              <td className="px-4 py-4 text-sm text-gray-600">
                {row.holiday}
              </td>
              <td className="px-4 py-4">
                <span
                  className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${statusStyles[row.status]}`}
                >
                  {row.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
