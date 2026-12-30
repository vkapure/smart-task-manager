import NavLinks from "./NavLinks";

// Shown from the "md" screen size up. Smaller screens use MobileNav instead.
function Sidebar() {
  return (
    <aside className="sticky top-16 hidden h-[calc(100svh-4rem)] w-56 shrink-0 border-r bg-sidebar md:block">
      <NavLinks />
    </aside>
  );
}

export default Sidebar;
