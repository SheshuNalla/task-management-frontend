
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/features/auth/auth.context";
import { useMembers } from "@/features/users/use-members";
import {
  useTasks,
  useUpdateTaskStatus,
  useAssignTask,
  useDeleteTask,
} from "./use-tasks";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Task, TaskStatus } from "./tasks.types";
import {
  CircleDashed,
  Clock3,
  CheckCircle2,
  Play,
  Check,
  Trash2,
  UserRound,
  ClipboardList,
} from "lucide-react";

const columns: {
  status: TaskStatus;
  title: string;
  icon: typeof CircleDashed;
  color: string;
  badge: string;
}[] = [
  {
    status: "backlog",
    title: "Backlog",
    icon: CircleDashed,
    color: "text-orange-600",
    badge: "bg-orange-100 text-orange-700 border-orange-200",
  },
  {
    status: "in_progress",
    title: "In Progress",
    icon: Clock3,
    color: "text-violet-600",
    badge: "bg-violet-100 text-violet-700 border-violet-200",
  },
  {
    status: "completed",
    title: "Completed",
    icon: CheckCircle2,
    color: "text-green-600",
    badge: "bg-green-100 text-green-700 border-green-200",
  },
];

const nextStatus: Partial<Record<TaskStatus, TaskStatus>> = {
  backlog: "in_progress",
  in_progress: "completed",
};

const actionLabels: Partial<Record<TaskStatus, string>> = {
  backlog: "Start Task",
  in_progress: "Complete Task",
};

function TaskLoadingSkeleton() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {columns.map((column) => (
        <div key={column.status} className="space-y-3">
          <div className="h-6 w-28 animate-pulse rounded bg-muted" />
          {[1, 2].map((item) => (
            <Card key={item} className="animate-pulse">
              <CardContent className="space-y-3 p-5">
                <div className="h-4 w-3/4 rounded bg-muted" />
                <div className="h-3 w-full rounded bg-muted" />
                <div className="h-3 w-1/2 rounded bg-muted" />
                <div className="h-8 w-28 rounded bg-muted" />
              </CardContent>
            </Card>
          ))}
        </div>
      ))}
    </div>
  );
}

export function TaskList() {
  const { user } = useAuth();
  const { data: tasks, isLoading, isError } = useTasks();
  const { data: members } = useMembers(user?.role === "admin");
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
  const updateStatus = useUpdateTaskStatus();
  const assignTask = useAssignTask();
  const deleteTask = useDeleteTask();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | TaskStatus
  >("all");
  const [assigneeFilter, setAssigneeFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");

  const memberNames = new Map(
    members?.map((member) => [member.id, member.name]) ?? [],
  );
  const filteredTasks = useMemo(() => {
  const search = searchTerm.trim().toLowerCase();

  return (tasks ?? [])
    .filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search) ||
        (task.description ?? "").toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "all" || task.status === statusFilter;

      const matchesAssignee =
        !user || user.role !== "admin" ||
        assigneeFilter === "all" ||
        task.assignedTo === assigneeFilter;

      return matchesSearch && matchesStatus && matchesAssignee;
    })
    .sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();

      return sortOrder === "newest"
        ? dateB - dateA
        : dateA - dateB;
    });
}, [
  tasks,
  searchTerm,
  statusFilter,
  assigneeFilter,
  sortOrder,
  user,
]);

  if (isLoading) {
    return <TaskLoadingSkeleton />;
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-dashed p-8 text-center">
        <p className="font-medium text-destructive">
          Could not load tasks.
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Please refresh or try again later.
        </p>
      </div>
    );
  }

  const renderTask = (task: Task) => {
    const next = nextStatus[task.status];
    const statusColumn = columns.find(
      (column) => column.status === task.status,
    );

    return (
      <Card
        key={task.id}
        className="group border shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
      >
        <CardHeader className="space-y-3 pb-3">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-base leading-snug">
              {task.title}
            </CardTitle>

            {statusColumn && (
              <Badge
                variant="outline"
                className={`shrink-0 ${statusColumn.badge}`}
              >
                {statusColumn.title}
              </Badge>
            )}
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <p className="min-h-10 text-sm leading-relaxed text-muted-foreground">
            {task.description || "No description provided."}
          </p>

          {user?.role === "admin" && (
            <div className="space-y-2 border-t pt-3">
              <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <UserRound size={14} />
                Assigned member
              </div>

              <select
                aria-label={`Assign ${task.title} to a member`}
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                value={task.assignedTo}
                disabled={
                  task.status === "completed" ||
                  !members?.length ||
                  assignTask.isPending
                }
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

              <p className="text-xs text-muted-foreground">
                {memberNames.get(task.assignedTo) ?? "Assigned member"}
                {task.status === "completed" && " · Reassignment disabled"}
              </p>
            </div>
          )}

          <div className="flex items-center justify-between gap-2 border-t pt-3">
            {next ? (
              <Button
                size="sm"
                className="gap-2"
                disabled={updateStatus.isPending}
                onClick={() =>
                  updateStatus.mutate({
                    taskId: task.id,
                    status: next,
                  })
                }
              >
                {task.status === "backlog" ? (
                  <Play size={14} />
                ) : (
                  <Check size={14} />
                )}
                {actionLabels[task.status]}
              </Button>
            ) : (
              <div className="flex items-center gap-1.5 text-sm font-medium text-green-600">
                <CheckCircle2 size={16} />
                Completed
              </div>
            )}

            {user?.role === "admin" && (
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                aria-label={`Delete ${task.title}`}
                disabled={deleteTask.isPending}
                onClick={() => setTaskToDelete(task)}
              >
                <Trash2 size={16} />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <>
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold">
                    {user?.role === "admin" ? "Task Management" : "My Assigned Tasks"}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Search, filter and organize your tasks.
                  </p>
                </div>

                <Badge variant="secondary" className="gap-1.5 px-3 py-1.5">
                  <ClipboardList size={14} />
                  {filteredTasks.length} Matching Tasks
                </Badge>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {/* Search */}
                <div className="relative lg:col-span-1">
                  <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <Input
                    placeholder="Search tasks..."
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    className="pl-9"
                  />
                </div>

                {/* Status filter */}
                <select
                  aria-label="Filter tasks by status"
                  value={statusFilter}
                  onChange={(event) =>
                    setStatusFilter(event.target.value as "all" | TaskStatus)
                  }
                  className="h-10 rounded-md border bg-background px-3 text-sm"
                >
                  <option value="all">All Statuses</option>
                  <option value="backlog">Backlog</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>

                {/* Admin-only member filter */}
                {user?.role === "admin" && (
                  <select
                    aria-label="Filter tasks by member"
                    value={assigneeFilter}
                    onChange={(event) => setAssigneeFilter(event.target.value)}
                    className="h-10 rounded-md border bg-background px-3 text-sm"
                  >
                    <option value="all">All Members</option>
                    {members?.map((member) => (
                      <option key={member.id} value={member.id}>
                        {member.name}
                      </option>
                    ))}
                  </select>
                )}

                {/* Sorting */}
                <select
                  aria-label="Sort tasks"
                  value={sortOrder}
                  onChange={(event) =>
                    setSortOrder(event.target.value as "newest" | "oldest")
                  }
                  className="h-10 rounded-md border bg-background px-3 text-sm"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">
                  Showing {filteredTasks.length} of {tasks?.length ?? 0} tasks
                </p>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSearchTerm("");
                    setStatusFilter("all");
                    setAssigneeFilter("all");
                    setSortOrder("newest");
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {user?.role === "admin"
                ? "Manage and track your team's tasks."
                : "Track and manage your assigned work."}
            </p>
          </div>

          <Badge variant="secondary" className="gap-1.5 px-3 py-1.5">
            <ClipboardList size={14} />
            {tasks?.length ?? 0} Tasks
          </Badge>
        </div>

        <div className="grid items-start gap-5 md:grid-cols-3">
          {columns.map((column) => {
            const columnTasks = filteredTasks.filter(
              (task) => task.status === column.status,
            );

            const Icon = column.icon;

            return (
              <div
                key={column.status}
                className="min-w-0 space-y-3 rounded-xl bg-muted/40 p-3"
              >
                <div className="flex items-center justify-between px-1 py-2">
                  <div className="flex items-center gap-2">
                    <Icon size={18} className={column.color} />
                    <h3 className="font-semibold">{column.title}</h3>
                  </div>

                  <span className="flex size-7 items-center justify-center rounded-full bg-background text-xs font-semibold shadow-sm">
                    {columnTasks.length}
                  </span>
                </div>

                {columnTasks.length > 0 ? (
                  <div className="space-y-3">
                    {columnTasks.map(renderTask)}
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed bg-background/60 px-4 py-8 text-center">
                    <Icon
                      size={25}
                      className={`mx-auto ${column.color} opacity-60`}
                    />
                    <p className="mt-2 text-sm font-medium">
                      No tasks here
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Tasks will appear here.
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
      <Dialog
      open={!!taskToDelete}
      onOpenChange={(open) => {
        if (!open && !deleteTask.isPending) {
          setTaskToDelete(null);
        }
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete this task?</DialogTitle>

          <DialogDescription>
            Are you sure you want to delete{" "}
            <strong>{taskToDelete?.title}</strong>?
            This action cannot be undone.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button
            variant="outline"
            disabled={deleteTask.isPending}
            onClick={() => setTaskToDelete(null)}
          >
            Cancel
          </Button>

          <Button
            variant="destructive"
            disabled={deleteTask.isPending}
            onClick={() => {
              if (!taskToDelete) return;

              deleteTask.mutate(taskToDelete.id, {
                onSuccess: () => setTaskToDelete(null),
              });
            }}
          >
            {deleteTask.isPending ? "Deleting..." : "Delete Task"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
    </>
  );
}
