import { useAuth } from "@/features/auth/auth.context";
import { useDashboard } from "./use-dashboard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CreateTaskForm } from "@/features/tasks/create-task-form";
import { TaskList } from "@/features/tasks/task-list";

export function DashboardPage() {
  const { user, logout } = useAuth();
  const { data: stats, isLoading, isError } = useDashboard();

  const cards = [
    { title: "Total Tasks", value: stats?.totalTasks ?? 0 },
    { title: "Backlog", value: stats?.backlog ?? 0 },
    { title: "In Progress", value: stats?.inProgress ?? 0 },
    { title: "Completed", value: stats?.completed ?? 0 },
  ];

  const handleLogout = async () => {
    await logout();
    window.location.href = "/login";
  };

  return (
    <main className="min-h-screen bg-muted/30 p-6 md:p-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">
              {user?.role === "admin" ? "Admin Dashboard" : "My Workspace"}
            </h1>

            <p className="mt-2 text-muted-foreground">
              {user?.role === "admin"
                ? "Manage tasks, assignments and team progress."
                : "View your assigned tasks and track your progress."}
            </p>
          </div>

          <Button variant="destructive" onClick={handleLogout}>
            Logout
          </Button>
        </div>

        {isLoading && <p>Loading dashboard...</p>}

        {isError && (
          <p className="text-destructive">
            Failed to load dashboard statistics.
          </p>
        )}

        {stats && (
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => (
              <Card key={card.title}>
                <CardHeader>
                  <CardTitle className="text-sm text-muted-foreground">
                    {card.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">{card.value}</p>
                </CardContent>
              </Card>
            ))}
          </section>
        )}
        {user?.role === "admin" && (
            <section>
                <CreateTaskForm />
            </section>
        )}
        <TaskList />
      </div>
    </main>
  );
}