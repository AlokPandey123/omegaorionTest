import type { ReactNode } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

interface Props {
  children: ReactNode;
  onNavigate: (page: string) => void;
  active: string;
  title: string;
  subtitle?: string;
}

export default function MainLayout({
  children,
  onNavigate,
  active,
  title,
  subtitle,
}: Props) {
  return (
    <div className="flex min-h-screen bg-[#F5F4F2]">
      <Sidebar active={active} onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col min-w-0">
        <Header title={title} subtitle={subtitle} />
        <main className="flex-1 p-6 lg:p-8 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
