
import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { TaskStatus } from "../tasks.types";

interface TaskFiltersProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;

  statusFilter: "all" | TaskStatus;
  setStatusFilter: (value: "all" | TaskStatus) => void;

  assigneeFilter: string;
  setAssigneeFilter: (value: string) => void;

  sortOrder: "newest" | "oldest";
  setSortOrder: (value: "newest" | "oldest") => void;

  members?: { id: string; name: string }[];
  isAdmin: boolean;

  matchingCount: number;
  totalCount: number;
}

export function TaskFilters({
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  assigneeFilter,
  setAssigneeFilter,
  sortOrder,
  setSortOrder,
  members,
  isAdmin,
  matchingCount,
  totalCount,
}: TaskFiltersProps) {
  const resetFilters = () => {
    setSearchTerm("");
    setStatusFilter("all");
    setAssigneeFilter("all");
    setSortOrder("newest");
  };

  return (
    <div className="space-y-4">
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

        {/* Status Filter */}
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

        {/* Admin-only Member Filter */}
        {isAdmin && (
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

      {/* Matching Count and Reset */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          Showing {matchingCount} of {totalCount} tasks
        </p>

        <Button
          variant="ghost"
          size="sm"
          onClick={resetFilters}
        >
          Reset Filters
        </Button>
      </div>
    </div>
  );
}
