import { useDeferredValue, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Plus } from "lucide-react";
import EmptyState from "@/component/EmptyState";
import LoadError from "@/component/LoadError";
import PageHeader from "@/component/PageHeader";
import PageLoader from "@/component/PageLoader";
import DeleteTaskDialog from "@/component/tasks/DeleteTaskDialog";
import TaskDialog from "@/component/tasks/TaskDialog";
import TaskFilters from "@/component/tasks/TaskFilters";
import TaskList from "@/component/tasks/TaskList";
import { Button } from "@/components/ui/button";
import { useTaskDialog } from "@/hooks/useTaskDialog";
import { useTasks } from "@/hooks/useTasks";
import {
  PRIORITY_FILTERS,
  SORT_OPTIONS,
  STATUS_FILTERS,
} from "@/utils/taskOptions";
import { getVisibleTasks } from "@/utils/tasks";

// Reads a filter from the URL. Unknown values fall back to the first option.
function getOption(searchParams, name, options) {
  const value = searchParams.get(name);
  return Object.hasOwn(options, value) ? value : Object.keys(options)[0];
}

function Tasks() {
  const { tasks, status: loadStatus, retry, updateTask } = useTasks();
  const editDialog = useTaskDialog();
  const deleteDialog = useTaskDialog();

  // The dropdowns live in the URL, so filtered lists can be linked to.
  const [searchParams, setSearchParams] = useSearchParams();
  const status = getOption(searchParams, "status", STATUS_FILTERS);
  const priority = getOption(searchParams, "priority", PRIORITY_FILTERS);
  const sort = getOption(searchParams, "sort", SORT_OPTIONS);

  // Deferring the search keeps typing smooth when the list is long.
  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);

  const visibleTasks = useMemo(
    () =>
      getVisibleTasks(tasks, { search: deferredSearch, status, priority, sort }),
    [tasks, deferredSearch, status, priority, sort],
  );

  function setFilter(name, value) {
    setSearchParams(
      (params) => {
        params.set(name, value);
        return params;
      },
      { replace: true },
    );
  }

  function clearFilters() {
    setSearch("");
    setSearchParams(
      (params) => {
        params.delete("status");
        params.delete("priority");
        return params;
      },
      { replace: true },
    );
  }

  function renderTasks() {
    if (loadStatus === "loading") {
      return <PageLoader />;
    }
    if (loadStatus === "error") {
      return (
        <LoadError message="Your tasks couldn't be loaded." onRetry={retry} />
      );
    }
    if (tasks.length === 0) {
      return (
        <EmptyState
          title="No tasks yet"
          description="Create your first task to get started."
        >
          <Button onClick={() => editDialog.show(null)}>Create a task</Button>
        </EmptyState>
      );
    }
    return (
      <>
        <TaskFilters
          search={search}
          onSearchChange={setSearch}
          filters={{ status, priority, sort }}
          onFilterChange={setFilter}
        />
        <p aria-live="polite" className="text-sm text-muted-foreground">
          Showing {visibleTasks.length} of {tasks.length}{" "}
          {tasks.length === 1 ? "task" : "tasks"}
        </p>
        {visibleTasks.length > 0 ? (
          <TaskList
            tasks={visibleTasks}
            onUpdate={updateTask}
            onEdit={editDialog.show}
            onDelete={deleteDialog.show}
          />
        ) : (
          <EmptyState
            title="No matching tasks"
            description="Try another search or clear the filters."
          >
            <Button variant="outline" onClick={clearFilters}>
              Clear filters
            </Button>
          </EmptyState>
        )}
      </>
    );
  }

  return (
    <div className="grid gap-5">
      <PageHeader title="My Tasks" description="Manage and track your tasks.">
        <Button
          disabled={loadStatus !== "ready"}
          onClick={() => editDialog.show(null)}
        >
          <Plus />
          New task
        </Button>
      </PageHeader>

      {renderTasks()}

      <TaskDialog {...editDialog.dialogProps} />
      <DeleteTaskDialog {...deleteDialog.dialogProps} />
    </div>
  );
}

export default Tasks;
