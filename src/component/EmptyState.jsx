function EmptyState({ title, description, children }) {
  return (
    <div className="grid justify-items-center gap-1 rounded-xl border border-dashed px-4 py-12 text-center">
      <p className="font-semibold">{title}</p>
      <p className="mb-3 text-sm text-muted-foreground">{description}</p>
      {children}
    </div>
  );
}

export default EmptyState;
