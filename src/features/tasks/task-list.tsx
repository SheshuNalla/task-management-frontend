
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/auth.context";
import { useMembers } from "@/features/users/use-members";
import {
  useTasks,
  useUpdateTaskStatus,
  useAssignTask,
  useDeleteTask,
} from "./use-tasks";
import type { Task, TaskStatus } from "./tasks.types";

const columns: { status: TaskStatus; title: string }[] = [
  { status: "backlog", title: "Backlog" },
  { status: "in_progress", title: "In Progress" },
  { status: "completed", title: "Completed" },
];

const nextStatus: Partial<Record<TaskStatus, TaskStatus>> = {
  backlog: "in_progress",
  in_progress: "completed",
};


const actionLabels: Partial<Record<TaskStatus, string>> = {
  backlog: "Start",
  in_progress: "Complete",
};

export function TaskList() {
  const { user } = useAuth();
  const { data: tasks, isLoading, isError } = useTasks();
  const { data: members } = useMembers(user?.role === "admin");

  const updateStatus = useUpdateTaskStatus();
  const assignTask = useAssignTask();
  const deleteTask = useDeleteTask();

  const memberNames = new Map(
    members?.map((member) => [member.id, member.name]) ?? [],
  );

  if (isLoading) return <p>Loading tasks...</p>;

  if (isError) {
    return (
      <p className="text-destructive">
        Could not load tasks. Please try again.
      </p>
    );
  }

  const renderTask = (task: Task) => {
    const next = nextStatus[task.status];

    return (
      <Card key={task.id}>
        <CardHeader>
          <CardTitle className="text-base">{task.title}</CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">
            {task.description || "No description provided."}
          </p>

          {user?.role === "admin" && (
            <div className="space-y-2">
              <p className="text-sm">
                Assigned to: {memberNames.get(task.assignedTo) ?? "Unknown"}
              </p>

              {task.status !== "completed" && (
                <select
                  className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                  value={task.assignedTo}
                  disabled={!members?.length || assignTask.isPending}
                  onChange={(event) =>
                    assignTask.mutate({
                      taskId: task.id,
                      assignedTo: event.target.value,
                    })
                  }
                >
                  {members?.map((member) => (
                    <option key={member.id} value={member.id}>
                      {member.name}
                    </option>
                  ))}
                </select>
              )}

              <Button
                variant="destructive"
                size="sm"
                disabled={deleteTask.isPending}
                onClick={() => {
                  if (window.confirm(`Delete "${task.title}"?`)) {
                    deleteTask.mutate(task.id);
                  }
                }}
              >
                Delete
              </Button>
            </div>
          )}

          {next && (
            <Button
              size="sm"
              disabled={updateStatus.isPending}
              onClick={() =>
                updateStatus.mutate({
                  taskId: task.id,
                  status: next,
                })
              }
            >
              {actionLabels[task.status]}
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
  };

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">
        {user?.role === "admin" ? "Task Management" : "My Assigned Tasks"}
      </h2>

      <div className="grid gap-5 md:grid-cols-3">
        {columns.map((column) => {
          const columnTasks =
            tasks?.filter((task) => task.status === column.status) ?? [];

          return (
            <div key={column.status} className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{column.title}</h3>
                <span className="rounded-full bg-muted px-2 py-1 text-xs">
                  {columnTasks.length}
                </span>
              </div>

              {columnTasks.length > 0 ? (
                columnTasks.map(renderTask)
              ) : (
                <p className="rounded-lg border border-dashed p-5 text-center text-sm text-muted-foreground">
                  No tasks
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
