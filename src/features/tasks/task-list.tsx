import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/auth.context";
import { useMembers } from "@/features/users/use-members";
import { useTasks, useUpdateTaskStatus } from "./use-tasks";
import type { TaskStatus } from "./tasks.types";

const nextStatus: Partial<Record<TaskStatus, TaskStatus>> = {
  backlog: "pending",
  pending: "completed",
};

const statusLabels: Record<TaskStatus, string> = {
  backlog: "Backlog",
  pending: "Pending",
  completed: "Completed",
};

export function TaskList() {
  const { user } = useAuth();

  const {
    data: tasks,
    isLoading,
    isError,
  } = useTasks();

  const { data: members } = useMembers(user?.role === "admin");
  const updateStatus = useUpdateTaskStatus();

  const memberNames = new Map(
    members?.map((member) => [member.id, member.name]) ?? [],
  );

  if (isLoading) {
    return <p className="text-muted-foreground">Loading tasks...</p>;
  }

  if (isError) {
    return (
      <p className="text-destructive">
        Could not load tasks. Please try again.
      </p>
    );
  }

  if (!tasks?.length) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-muted-foreground">
          No tasks found.
        </CardContent>
      </Card>
    );
  }

  const handleStatusUpdate = (taskId: string, status: TaskStatus) => {
    updateStatus.mutate({ taskId, status });
  };

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">
        {user?.role === "admin" ? "All Tasks" : "My Assigned Tasks"}
      </h2>

      <div className="grid gap-4 md:grid-cols-2">
        {tasks.map((task) => {
          const next = nextStatus[task.status];

          return (
            <Card key={task.id}>
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <CardTitle className="text-base">
                    {task.title}
                  </CardTitle>

                  <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium capitalize">
                    {statusLabels[task.status]}
                  </span>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  {task.description || "No description provided."}
                </p>

                {user?.role === "admin" && (
                  <p className="text-sm">
                    Assigned to:{" "}
                    <span className="font-medium">
                      {memberNames.get(task.assignedTo) ?? "Loading member..."}
                    </span>
                  </p>
                )}

                {next && (
                  <Button
                    size="sm"
                    disabled={updateStatus.isPending}
                    onClick={() => handleStatusUpdate(task.id, next)}
                  >
                    Move to {statusLabels[next]}
                  </Button>
                )}

                {task.status === "completed" && (
                  <p className="text-sm font-medium text-green-600">
                    Task completed
                  </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}