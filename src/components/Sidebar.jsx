import {
  LayoutDashboard,
  Users,
  Library,
  FileText,
  GraduationCap,
  BookOpen,
  MessageSquare,
  BarChart3,
  Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const nav = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/cohortes", label: "Cohortes", icon: Users },
  { to: "/modules", label: "Modules", icon: Library },
  { to: "/travaux", label: "Travaux", icon: FileText },
  { to: "/evaluations", label: "Évaluations", icon: GraduationCap },
  { to: "/ressources", label: "Ressources", icon: BookOpen },
  { to: "/messages", label: "Messages", icon: MessageSquare },
  { to: "/statistiques", label: "Statistiques", icon: BarChart3 },
  { to: "/admin", label: "Administrateur", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="w-20 hover:w-60 transition-all duration-300 ease-in-out min-h-screen bg-white border-r border-gray-200 flex flex-col group shadow-sm">
      {/* Logo */}
      <div className="h-16 flex items-center justify-center border-b border-gray-100">
        <img
          src="/awd-logo.webp"
          alt="African Wealths Development"
          className="h-14 w-auto transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-6 space-y-1">
        {nav.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end
              className={({ isActive }) =>
                [
                  "flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm transition-all duration-300",
                  isActive
                    ? "bg-gradient-to-r from-blue-100 via-blue-200 to-blue-300 text-blue-700 font-semibold shadow-sm"
                    : "text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 hover:text-blue-600",
                ].join(" ")
              }
            >
              <Icon size={20} className="shrink-0" />
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {item.label}
              </span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
