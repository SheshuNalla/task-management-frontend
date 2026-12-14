
import {
  Card,
  CardContent,
} from "@/components/ui/card";

import {
  CircleDashed,
  Clock3,
  CheckCircle2,
} from "lucide-react";

import type { TaskStatus } from "../tasks.types";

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

export function TaskLoadingSkeleton() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {columns.map((column) => (
        <div key={column.status} className="space-y-3">
          <div className="flex items-center gap-2">
            <column.icon size={18} className={column.color} />
            <div className="h-6 w-28 animate-pulse rounded bg-muted" />
          </div>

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
