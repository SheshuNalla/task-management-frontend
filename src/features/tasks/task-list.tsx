import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { useAuth } from "@/features/auth/auth.context";
import { useMembers } from "@/features/users/use-members";

import {
  CheckCircle2,
  CircleDashed,
  ClipboardList,
  Clock3,
} from "lucide-react";

import type { Task, TaskStatus } from "./tasks.types";

import {
  useAssignTask,
  useDeleteTask,
  useTasks,
  useUpdateTaskStatus,
} from "./use-tasks";

import { TaskCard } from "./components/task-card";
import { TaskFilters } from "./components/task-filters";
import { TaskLoadingSkeleton } from "./components/task-loading-skeleton";

const columns: {
  status: TaskStatus;
  title: string;
  icon: typeof CircleDashed;
  color: string;
}[] = [
  {
    status: "backlog",
    title: "Backlog",
    icon: CircleDashed,
    color: "text-orange-600",
  },
  {
    status: "in_progress",
    title: "In Progress",
    icon: Clock3,
    color: "text-violet-600",
  },
  {
    status: "completed",
    title: "Completed",
    icon: CheckCircle2,
    color: "text-green-600",
  },
];

export function TaskList() {
  const { user } = useAuth();

  const { data: tasks, isLoading, isError } = useTasks();
  const { data: members } = useMembers(user?.role === "admin");

  const updateStatus = useUpdateTaskStatus();
  const assignTask = useAssignTask();
  const deleteTask = useDeleteTask();

  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | TaskStatus>("all");
  const [assigneeFilter, setAssigneeFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");

  const isAdmin = user?.role === "admin";

  const memberNames = new Map(
    members?.map((member) => [member.id, member.name]) ?? [],
  );

  // Search, filter and sort tasks.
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
          !isAdmin ||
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
    isAdmin,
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

  return (
    <>
      <section className="space-y-5">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold">
                {isAdmin ? "Task Management" : "My Assigned Tasks"}
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                {isAdmin
                  ? "Manage and track your team's tasks."
                  : "Track and manage your assigned work."}
              </p>
            </div>

            <Badge variant="secondary" className="gap-1.5 px-3 py-1.5">
              <ClipboardList size={14} />
              {tasks?.length ?? 0} Tasks
            </Badge>
          </div>

          {/* Reusable filters */}
          <TaskFilters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            assigneeFilter={assigneeFilter}
            setAssigneeFilter={setAssigneeFilter}
            sortOrder={sortOrder}
            setSortOrder={setSortOrder}
            members={members}
            isAdmin={isAdmin}
            matchingCount={filteredTasks.length}
            totalCount={tasks?.length ?? 0}
          />
        </div>

        {/* Kanban board */}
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
                {/* Column header */}
                <div className="flex items-center justify-between px-1 py-2">
                  <div className="flex items-center gap-2">
                    <Icon size={18} className={column.color} />

                    <h3 className="font-semibold">{column.title}</h3>
                  </div>

                  <span className="flex size-7 items-center justify-center rounded-full bg-background text-xs font-semibold shadow-sm">
                    {columnTasks.length}
                  </span>
                </div>

                {/* Task cards */}
                {columnTasks.length > 0 ? (
                  <div className="space-y-3">
                    {columnTasks.map((task) => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        isAdmin={isAdmin}
                        memberName={memberNames.get(task.assignedTo)}
                        members={members}
                        isAssigning={assignTask.isPending}
                        isUpdatingStatus={updateStatus.isPending}
                        isDeleting={deleteTask.isPending}
                        onAssign={(taskId, assignedTo) =>
                          assignTask.mutate({
                            taskId,
                            assignedTo,
                          })
                        }
                        onUpdateStatus={(taskId, status) =>
                          updateStatus.mutate({
                            taskId,
                            status,
                          })
                        }
                        onDelete={setTaskToDelete}
                      />
                    ))}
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

      {/* Delete confirmation dialog */}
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