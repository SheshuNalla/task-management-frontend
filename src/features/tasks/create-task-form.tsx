import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { useMembers } from "@/features/users/use-members"
import { useCreateTask } from "./use-tasks";
import {
  createTaskSchema,
  type CreateTaskFormValues,
} from "./task.schema"

export function CreateTaskForm() {
  const { data: members, isLoading, isError } = useMembers();
  const createTask = useCreateTask();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateTaskFormValues>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      title: "",
      description: "",
      assignedTo: "",
    },
  });

  const onSubmit = (values: CreateTaskFormValues) => {
    createTask.mutate(
      {
        title: values.title,
        description: values.description || undefined,
        assignedTo: values.assignedTo,
      },
      {
        onSuccess: () => reset(),
      },
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create New Task</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Task Title</Label>
            <Input
              id="title"
              placeholder="Enter task title"
              {...register("title")}
            />
            {errors.title && (
              <p className="text-sm text-destructive">
                {errors.title.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <textarea
              id="description"
              placeholder="Enter task description"
              rows={3}
              className="w-full rounded-md border bg-background px-3 py-2 text-sm"
              {...register("description")}
            />
            {errors.description && (
              <p className="text-sm text-destructive">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="assignedTo">Assign To</Label>

            <select
              id="assignedTo"
              className="w-full rounded-md border bg-background px-3 py-2 text-sm"
              disabled={isLoading || isError || !members?.length}
              {...register("assignedTo")}
            >
              <option value="">Select a member</option>
              {members?.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name} ({member.email})
                </option>
              ))}
            </select>

            {errors.assignedTo && (
              <p className="text-sm text-destructive">
                {errors.assignedTo.message}
              </p>
            )}

            {isLoading && (
              <p className="text-sm text-muted-foreground">
                Loading members...
              </p>
            )}

            {isError && (
              <p className="text-sm text-destructive">
                Could not load members. Refresh and try again.
              </p>
            )}

            {!isLoading && !isError && members?.length === 0 && (
              <p className="text-sm text-muted-foreground">
                No members available.
              </p>
            )}
          </div>

          <Button
            type="submit"
            disabled={createTask.isPending || isLoading || !members?.length}
          >
            {createTask.isPending ? "Creating..." : "Create Task"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}