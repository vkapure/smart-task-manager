import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormError from "@/component/FormError";
import SelectField from "@/component/SelectField";
import TextField from "@/component/TextField";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { PRIORITY_LABELS, STATUS_LABELS } from "@/utils/taskOptions";
import { taskSchema } from "@/utils/validation";

// Creates a task, or edits one when `task` is passed.
function TaskForm({ task, onSubmit, onCancel }) {
  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: task?.title ?? "",
      description: task?.description ?? "",
      priority: task?.priority ?? "medium",
      status: task?.status ?? "todo",
      dueDate: task?.dueDate ?? "",
    },
  });

  async function save(values) {
    try {
      await onSubmit(values);
    } catch (error) {
      setError("root", { message: error.message });
    }
  }

  return (
    <form onSubmit={handleSubmit(save)} noValidate className="grid gap-4">
      <FormError error={errors.root} />
      <TextField
        label="Title"
        placeholder="What needs to be done?"
        error={errors.title}
        {...register("title")}
      />
      <TextField
        as={Textarea}
        label="Description"
        placeholder="Add more detail (optional)"
        error={errors.description}
        {...register("description")}
      />
      <div className="grid grid-cols-2 gap-4">
        <Controller
          name="priority"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Priority"
              options={PRIORITY_LABELS}
              value={field.value}
              onValueChange={field.onChange}
            />
          )}
        />
        <Controller
          name="status"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Status"
              options={STATUS_LABELS}
              value={field.value}
              onValueChange={field.onChange}
            />
          )}
        />
      </div>
      <TextField
        label="Due date"
        type="date"
        max="9999-12-31"
        error={errors.dueDate}
        {...register("dueDate")}
      />
      <div className="flex justify-end gap-2">
        <Button variant="outline" disabled={isSubmitting} onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : task ? "Save changes" : "Add task"}
        </Button>
      </div>
    </form>
  );
}

export default TaskForm;
