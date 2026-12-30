import { usePageTitle } from "@/hooks/usePageTitle";

// `children` is for the page's main action, shown on the right.
function PageHeader({ title, description, children }) {
  usePageTitle(title);

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="text-muted-foreground">{description}</p>
      </div>
      {children}
    </div>
  );
}

export default PageHeader;
