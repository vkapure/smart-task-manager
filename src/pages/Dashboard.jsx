import {
  Circle,
  CircleAlert,
  CircleCheck,
  CircleDot,
  ListTodo,
  Plus,
} from "lucide-react";
import EmptyState from "@/component/EmptyState";
import LoadError from "@/component/LoadError";
import PageHeader from "@/component/PageHeader";
import PageLoader from "@/component/PageLoader";
import StatCard from "@/component/dashboard/StatCard";
import TaskSummary from "@/component/dashboard/TaskSummary";
import TaskDialog from "@/component/tasks/TaskDialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";
import { useAuth } from "@/hooks/useAuth";
import { useTaskDialog } from "@/hooks/useTaskDialog";
import { useTasks } from "@/hooks/useTasks";
import { STATUS_LABELS } from "@/utils/taskOptions";
import { getNewestTasks, getTasksDueSoon, getTaskStats } from "@/utils/tasks";

function Dashboard() {
  const { user } = useAuth();
  const { tasks, status, retry } = useTasks();
  const editDialog = useTaskDialog();

  function renderOverview() {
    if (status === "loading") {
      return <PageLoader />;
    }
    if (status === "error") {
      return (
        <LoadError message="Your tasks couldn't be loaded." onRetry={retry} />
      );
    }
    if (tasks.length === 0) {
      return (
        <EmptyState
          title="No tasks yet"
          description="Your progress shows up here once you add a task."
        >
          <Button onClick={() => editDialog.show(null)}>Create a task</Button>
        </EmptyState>
      );
    }

    const stats = getTaskStats(tasks);
    return (
      <>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
          <StatCard
            label="All tasks"
            value={stats.total}
            icon={ListTodo}
            to="/tasks"
            className="col-span-2 lg:col-span-1"
          />
          <StatCard
            label={STATUS_LABELS.todo}
            value={stats.todo}
            icon={Circle}
            to="/tasks?status=todo"
          />
          <StatCard
            label={STATUS_LABELS["in-progress"]}
            value={stats["in-progress"]}
            icon={CircleDot}
            to="/tasks?status=in-progress"
          />
          <StatCard
            label={STATUS_LABELS.done}
            value={stats.done}
            icon={CircleCheck}
            to="/tasks?status=done"
          />
          <StatCard
            label="Overdue"
            value={stats.overdue}
            icon={CircleAlert}
            to="/tasks?status=overdue"
            isAlert={stats.overdue > 0}
          />
        </div>

        <Card>
          <CardContent>
            <Progress
              value={Math.round((stats.done / stats.total) * 100)}
              className="**:data-[slot=progress-track]:h-2"
            >
              <ProgressLabel>
                {stats.done} of {stats.total} done
              </ProgressLabel>
              <ProgressValue />
            </Progress>
          </CardContent>
        </Card>

        <div className="grid items-start gap-5 md:grid-cols-2">
          <TaskSummary
            title="Due soon"
            tasks={getTasksDueSoon(tasks)}
            emptyText="Nothing is due in the next 7 days."
            to="/tasks?sort=due-date"
            onOpen={editDialog.show}
          />
          <TaskSummary
            title="Recently added"
            tasks={getNewestTasks(tasks)}
            to="/tasks"
            onOpen={editDialog.show}
          />
        </div>
      </>
    );
  }

  return (
    <div className="grid gap-5">
      <PageHeader title="Dashboard" description={`Welcome back, ${user.name}.`}>
        <Button
          disabled={status !== "ready"}
          onClick={() => editDialog.show(null)}
        >
          <Plus />
          New task
        </Button>
      </PageHeader>

      {renderOverview()}

      <TaskDialog {...editDialog.dialogProps} />
    </div>
  );
}

export default Dashboard;
