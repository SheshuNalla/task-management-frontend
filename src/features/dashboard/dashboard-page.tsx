
import { useAuth } from "@/features/auth/auth.context";
import { useDashboard } from "./use-dashboard";

import { CreateTaskForm } from "@/features/tasks/create-task-form";
import { TaskList } from "@/features/tasks/task-list";

import { DashboardNavbar } from "./components/dashboard-navbar";
import { DashboardStats } from "./components/dashboard-stats";
import { DashboardOverview } from "./components/dashboard-overview";

export function DashboardPage() {
  const { user } = useAuth();
  const { data: stats, isLoading, isError } = useDashboard();

  const isAdmin = user?.role === "admin";

  return (
    <div className="min-h-screen bg-slate-50">

      <DashboardNavbar />

      <main className="mx-auto max-w-7xl space-y-8 p-5 md:p-8">

        {/* Welcome and Completion Progress */}
        <DashboardOverview
          userName={user?.name}
          isAdmin={isAdmin}
          totalTasks={stats?.totalTasks ?? 0}
          completed={stats?.completed ?? 0}
        />

        {/* Statistics Cards */}
        <DashboardStats
          stats={stats}
          isLoading={isLoading}
          isError={isError}
        />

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
