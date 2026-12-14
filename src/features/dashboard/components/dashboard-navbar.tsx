
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ClipboardList,
  LogOut,
  UserRound,
} from "lucide-react";

import { useAuth } from "@/features/auth/auth.context";
import { Button } from "@/components/ui/button";

export function DashboardNavbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("overview");

  const isAdmin = user?.role === "admin";

  const navigationItems = [
    { id: "overview", label: "Dashboard" },
    { id: "task-board", label: isAdmin ? "All Tasks" : "My Tasks" },
    ...(isAdmin
      ? [{ id: "create-task", label: "Assign Tasks" }]
      : []),
  ];

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-40 border-b bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <a
          href="#overview"
          onClick={() => setActiveSection("overview")}
          className="flex shrink-0 items-center gap-2 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <div className="rounded-lg bg-primary p-2 text-primary-foreground">
            <ClipboardList size={21} />
          </div>

          <span className="text-lg font-bold tracking-tight">
            Task Management
          </span>
        </a>

        {/* Navigation Links */}
        <nav className="flex items-center gap-1 overflow-x-auto">
          {navigationItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActiveSection(item.id)}
              className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                activeSection === item.id
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* User Profile and Logout */}
        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold">
              {user?.name}
            </p>

            <p className="text-xs capitalize text-muted-foreground">
              {user?.role}
            </p>
          </div>

          <div className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary">
            <UserRound size={19} />
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="gap-2 transition-colors hover:bg-destructive hover:text-white hover:border-destructive"
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
