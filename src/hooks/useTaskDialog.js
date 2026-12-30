import { useCallback, useState } from "react";

// Open/closed state for a dialog about one task. The task is kept while the
// dialog closes, so its text doesn't change during the animation.
export function useTaskDialog() {
  const [state, setState] = useState({ open: false, task: null });

  const show = useCallback((task) => setState({ open: true, task }), []);
  const onOpenChange = useCallback(
    (open) => setState((previousState) => ({ ...previousState, open })),
    [],
  );

  return { show, dialogProps: { ...state, onOpenChange } };
}
