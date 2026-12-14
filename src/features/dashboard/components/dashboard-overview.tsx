
import { Card, CardContent } from "@/components/ui/card";
import { CreateTaskDialog } from "@/features/tasks/components/create-task-dialog";
interface DashboardOverviewProps {
  userName?: string;
  isAdmin: boolean;
  totalTasks: number;
  completed: number;
}

export function DashboardOverview({
  userName,
  isAdmin,
  totalTasks,
  completed,
}: DashboardOverviewProps) {
  const completionRate =
    totalTasks > 0
      ? Math.round((completed / totalTasks) * 100)
      : 0;

  return (
    <>
      {/* Welcome Section */}
      <section
        id="overview"
        className="flex items-center justify-between gap-4 scroll-mt-24"
      >
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            Welcome back, {userName}!
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            {isAdmin
              ? "Here's an overview of your team's task progress."
              : "Here's an overview of your assigned tasks."}
          </p>
        </div>

        {isAdmin && <CreateTaskDialog />}
      </section>

      {/* Completion Progress */}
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
            {completed} of {totalTasks} tasks completed
          </p>
        </CardContent>
      </Card>
    </>
  );
}
