import { Badge } from "@/components/ui/badge";
import { PRIORITY_LABELS } from "@/utils/taskOptions";

const VARIANTS = {
  low: "secondary",
  medium: "outline",
  high: "destructive",
};

function PriorityBadge({ priority }) {
  return <Badge variant={VARIANTS[priority]}>{PRIORITY_LABELS[priority]}</Badge>;
}

export default PriorityBadge;
