
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  Check,
  CheckCircle2,
  Play,
  Trash2,
  UserRound,
} from "lucide-react";

import type { Task, TaskStatus } from "../tasks.types";

interface TaskCardProps {
  task: Task;
  isAdmin: boolean;
  memberName?: string;
  members?: { id: string; name: string }[];
  isAssigning: boolean;
  isUpdatingStatus: boolean;
  isDeleting: boolean;
  onAssign: (taskId: string, assignedTo: string) => void;
  onUpdateStatus: (taskId: string, status: TaskStatus) => void;
  onDelete: (task: Task) => void;
}

const nextStatus: Partial<Record<TaskStatus, TaskStatus>> = {
  backlog: "in_progress",
  in_progress: "completed",
};

const actionLabels: Partial<Record<TaskStatus, string>> = {
  backlog: "Start Task",
  in_progress: "Complete Task",
};

const statusDetails: Record<
  TaskStatus,
  { title: string; badge: string }
> = {
  backlog: {
    title: "Backlog",
    badge: "bg-orange-100 text-orange-700 border-orange-200",
  },
  in_progress: {
    title: "In Progress",
    badge: "bg-violet-100 text-violet-700 border-violet-200",
  },
  completed: {
    title: "Completed",
    badge: "bg-green-100 text-green-700 border-green-200",
  },
};

export function TaskCard({
  task,
  isAdmin,
  memberName,
  members,
  isAssigning,
  isUpdatingStatus,
  isDeleting,
  onAssign,
  onUpdateStatus,
  onDelete,
}: TaskCardProps) {
  const next = nextStatus[task.status];
  const status = statusDetails[task.status];

  return (
    <Card className="group border shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      <CardHeader className="space-y-3 pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base leading-snug">
            {task.title}
          </CardTitle>

          <Badge
            variant="outline"
            className={`shrink-0 ${status.badge}`}
          >
            {status.title}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="min-h-10 text-sm leading-relaxed text-muted-foreground">
          {task.description || "No description provided."}
        </p>

        {/* Admin Assignment */}
        {isAdmin && (
          <div className="space-y-2 border-t pt-3">
            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <UserRound size={14} />
              Assigned member
            </div>

            {task.status === "backlog" ? (
              <select
                aria-label={`Assign ${task.title} to a member`}
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                value={task.assignedTo}
                disabled={!members?.length || isAssigning}
                onChange={(event) =>
                  onAssign(task.id, event.target.value)
                }
              >
                {members?.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
            ) : (
              <div className="rounded-lg border bg-muted/40 px-3 py-2 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium">
                    {memberName ?? "Assigned member"}
                  </span>
                </div>

                
              </div>
            )}
          </div>
        )}

        {/* Task Actions */}
        <div className="flex items-center justify-between gap-2 border-t pt-3">
          {next ? (
            <Button
              size="sm"
              className="gap-2"
              disabled={isUpdatingStatus}
              onClick={() => onUpdateStatus(task.id, next)}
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

          {isAdmin && (
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
              aria-label={`Delete ${task.title}`}
              disabled={isDeleting}
              onClick={() => onDelete(task)}
            >
              <Trash2 size={16} />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
