import type { Employee } from "../components/EmployeeCard";

export const employees: Employee[] = [
  {
    id: 1,
    name: "Ethan Lee",
    role: "IT Specialist",
    department: "Engineering",
    image: "https://i.pravatar.cc/150?img=1",
    email: "ethan.lee@core.com",
    phone: "+1 (555) 123-4567",
    status: "active",
  },
  {
    id: 2,
    name: "Emily Baker",
    role: "Marketing Manager",
    department: "Marketing",
    image: "https://i.pravatar.cc/150?img=5",
    email: "emily.baker@core.com",
    phone: "+1 (555) 234-5678",
    status: "active",
  },
  {
    id: 3,
    name: "Michael Shaun",
    role: "Sales Director",
    department: "Sales",
    image: "https://i.pravatar.cc/150?img=3",
    email: "michael.shaun@core.com",
    phone: "+1 (555) 345-6789",
    status: "on-leave",
  },
  {
    id: 4,
    name: "Liam Carter",
    role: "Product Designer",
    department: "Design",
    image: "https://i.pravatar.cc/150?img=4",
    email: "liam.carter@core.com",
    phone: "+1 (555) 456-7890",
    status: "active",
  },
  {
    id: 5,
    name: "Sophia Martinez",
    role: "HR Coordinator",
    department: "Human Resources",
    image: "https://i.pravatar.cc/150?img=9",
    email: "sophia.m@core.com",
    phone: "+1 (555) 567-8901",
    status: "active",
  },
  {
    id: 6,
    name: "James Wilson",
    role: "DevOps Engineer",
    department: "Engineering",
    image: "https://i.pravatar.cc/150?img=11",
    email: "james.w@core.com",
    phone: "+1 (555) 678-9012",
    status: "active",
  },
  {
    id: 7,
    name: "Olivia Johnson",
    role: "Financial Analyst",
    department: "Finance",
    image: "https://i.pravatar.cc/150?img=26",
    email: "olivia.j@core.com",
    phone: "+1 (555) 789-0123",
    status: "inactive",
  },
  {
    id: 8,
    name: "Noah Brown",
    role: "Backend Developer",
    department: "Engineering",
    image: "https://i.pravatar.cc/150?img=12",
    email: "noah.b@core.com",
    phone: "+1 (555) 890-1234",
    status: "active",
  },
];

export interface TimesheetRow {
  name: string;
  avatar: string;
  date: string;
  clockIn: string;
  clockOut: string;
  total: string;
  regular: string;
  overtime: string;
  ot2: string;
  holiday: string;
  status: "approved" | "pending" | "rejected";
}

export const timesheetData: TimesheetRow[] = [
  {
    name: "Michael Shaun",
    avatar: "https://i.pravatar.cc/150?img=3",
    date: "Feb 16, 2026",
    clockIn: "08:00",
    clockOut: "15:23",
    total: "07:23",
    regular: "07:23",
    overtime: "-",
    ot2: "-",
    holiday: "-",
    status: "approved",
  },
  {
    name: "Ethan Lee",
    avatar: "https://i.pravatar.cc/150?img=1",
    date: "Feb 16, 2026",
    clockIn: "07:30",
    clockOut: "16:58",
    total: "08:28",
    regular: "08:00",
    overtime: "-",
    ot2: "-",
    holiday: "0:28",
    status: "approved",
  },
  {
    name: "Emily Baker",
    avatar: "https://i.pravatar.cc/150?img=5",
    date: "Feb 16, 2026",
    clockIn: "09:00",
    clockOut: "18:30",
    total: "09:30",
    regular: "08:00",
    overtime: "1:30",
    ot2: "-",
    holiday: "-",
    status: "pending",
  },
  {
    name: "Liam Carter",
    avatar: "https://i.pravatar.cc/150?img=4",
    date: "Feb 16, 2026",
    clockIn: "08:15",
    clockOut: "17:15",
    total: "09:00",
    regular: "08:00",
    overtime: "1:00",
    ot2: "-",
    holiday: "-",
    status: "approved",
  },
  {
    name: "Sophia Martinez",
    avatar: "https://i.pravatar.cc/150?img=9",
    date: "Feb 16, 2026",
    clockIn: "08:30",
    clockOut: "16:30",
    total: "08:00",
    regular: "08:00",
    overtime: "-",
    ot2: "-",
    holiday: "-",
    status: "approved",
  },
  {
    name: "James Wilson",
    avatar: "https://i.pravatar.cc/150?img=11",
    date: "Feb 16, 2026",
    clockIn: "07:45",
    clockOut: "19:00",
    total: "11:15",
    regular: "08:00",
    overtime: "3:15",
    ot2: "-",
    holiday: "-",
    status: "pending",
  },
];
