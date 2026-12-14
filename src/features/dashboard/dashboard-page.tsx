
import { useNavigate } from "react-router-dom";
import {
  ClipboardList,
  LogOut,
  UserRound,
  ListTodo,
  CircleDashed,
  Clock3,
  CheckCircle2,
} from "lucide-react";

import { useAuth } from "@/features/auth/auth.context";
import { useDashboard } from "./use-dashboard";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CreateTaskForm } from "@/features/tasks/create-task-form";
import { TaskList } from "@/features/tasks/task-list";
import { useState } from "react";

export function DashboardPage() {
  const { user, logout } = useAuth();
  const { data: stats, isLoading, isError } = useDashboard();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("overview");

  const isAdmin = user?.role === "admin";

  const cards = [
    {
      title: "Total Tasks",
      value: stats?.totalTasks ?? 0,
      icon: ListTodo,
      color: "text-blue-600",
      background: "bg-blue-100",
    },
    {
      title: "Backlog",
      value: stats?.backlog ?? 0,
      icon: CircleDashed,
      color: "text-orange-600",
      background: "bg-orange-100",
    },
    {
      title: "In Progress",
      value: stats?.inProgress ?? 0,
      icon: Clock3,
      color: "text-violet-600",
      background: "bg-violet-100",
    },
    {
      title: "Completed",
      value: stats?.completed ?? 0,
      icon: CheckCircle2,
      color: "text-green-600",
      background: "bg-green-100",
    },
  ];

  const completionRate =
    stats && stats.totalTasks > 0
      ? Math.round((stats.completed / stats.totalTasks) * 100)
      : 0;

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-40 border-b bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

          {/* Logo */}
          <a
            href="#overview"
            className="flex shrink-0 items-center gap-2 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <div className="rounded-lg bg-primary p-2 text-primary-foreground">
              <ClipboardList size={21} />
            </div>
            <span className="text-lg font-bold tracking-tight">
              TaskFlow
            </span>
          </a>

          {/* Navigation Links */}
          <nav className="flex items-center gap-1 overflow-x-auto">
            {[
              { id: "overview", label: "Dashboard" },
              { id: "task-board", label: isAdmin ? "All Tasks" : "My Tasks" },
              ...(isAdmin
                ? [{ id: "create-task", label: "Assign Tasks" }]
                : []),
            ].map((item) => (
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

      {/* Main Dashboard */}
      <main className="mx-auto max-w-7xl space-y-8 p-5 md:p-8">

        {/* Welcome Section */}
        <section id="overview" className="scroll-mt-24">
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            Welcome back, {user?.name}!
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            {isAdmin
              ? "Here's an overview of your team's task progress."
              : "Here's an overview of your assigned tasks."}
          </p>
        </section>

        {/* Statistics Cards */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">
            Task Overview
          </h2>

          {isLoading && (
            <p className="text-sm text-muted-foreground">
              Loading dashboard statistics...
            </p>
          )}

          {isError && (
            <p className="text-sm text-destructive">
              Failed to load dashboard statistics.
            </p>
          )}

          {stats && (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {cards.map((card) => {
                const Icon = card.icon;

                return (
                  <Card
                    key={card.title}
                    className="border-0 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                  >
                    <CardContent className="flex items-center justify-between p-5">
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">
                          {card.title}
                        </p>
                        <p className="text-3xl font-bold">
                          {card.value}
                        </p>
                      </div>

                      <div className={`rounded-xl p-3 ${card.background} ${card.color}`}>
                        <Icon size={23} />
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </section>

        {/* Completion Progress */}
        {stats && (
          <Card className="border-0 shadow-sm">
            <CardContent className="space-y-4 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-semibold">
                    Completion Progress
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Percentage of tasks completed
                  </p>
                </div>

                <span className="text-2xl font-bold text-green-600">
                  {completionRate}%
                </span>
              </div>

              <div
                className="h-3 overflow-hidden rounded-full bg-muted"
                role="progressbar"
                aria-label="Task completion progress"
                aria-valuenow={completionRate}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full bg-green-500 transition-all duration-500"
                  style={{ width: `${completionRate}%` }}
                />
              </div>

              <p className="text-xs text-muted-foreground">
                {stats.completed} of {stats.totalTasks} tasks completed
              </p>
            </CardContent>
          </Card>
        )}

        {/* Create Task */}
        {isAdmin && (
          <section
            id="create-task"
            className="scroll-mt-24 space-y-4"
          >
            <div>
              <h2 className="text-lg font-semibold">
                Create New Task
              </h2>
              <p className="text-sm text-muted-foreground">
                Create a task and assign it to a team member.
              </p>
            </div>

            <CreateTaskForm />
          </section>
        )}

        {/* Task Board */}
        <section id="task-board" className="scroll-mt-24">
          <TaskList />
        </section>

        {/* Footer */}
        <footer className="border-t py-5 text-center text-xs text-muted-foreground">
          TaskFlow · Task Management Application
        </footer>
      </main>
    </div>
  );
}
