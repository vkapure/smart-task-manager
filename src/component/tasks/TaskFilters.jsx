import { Search } from "lucide-react";
import OptionSelect from "@/component/OptionSelect";
import { Input } from "@/components/ui/input";
import {
  PRIORITY_FILTERS,
  SORT_OPTIONS,
  STATUS_FILTERS,
} from "@/utils/taskOptions";

function TaskFilters({ search, onSearchChange, filters, onFilterChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      <div className="relative min-w-52 flex-1">
        <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          aria-label="Search tasks"
          placeholder="Search tasks..."
          className="pl-8"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>
      <OptionSelect
        aria-label="Filter by status"
        options={STATUS_FILTERS}
        value={filters.status}
        onValueChange={(status) => onFilterChange("status", status)}
      />
      <OptionSelect
        aria-label="Filter by priority"
        options={PRIORITY_FILTERS}
        value={filters.priority}
        onValueChange={(priority) => onFilterChange("priority", priority)}
      />
      <OptionSelect
        aria-label="Sort tasks"
        options={SORT_OPTIONS}
        value={filters.sort}
        onValueChange={(sort) => onFilterChange("sort", sort)}
      />
    </div>
  );
}

export default TaskFilters;
