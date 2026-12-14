
import {
  ListTodo,
  CircleDashed,
  Clock3,
  CheckCircle2,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

interface DashboardStatsProps {
  stats?: {
    totalTasks: number;
    backlog: number;
    inProgress: number;
    completed: number;
  };
  isLoading: boolean;
  isError: boolean;
}

export function DashboardStats({
  stats,
  isLoading,
  isError,
}: DashboardStatsProps) {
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

  return (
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

                  <div
                    className={`rounded-xl p-3 ${card.background} ${card.color}`}
                  >
                    <Icon size={23} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </section>
  );
}
