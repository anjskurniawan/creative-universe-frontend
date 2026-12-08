import Files from "@react-spectrum/s2/icons/Files";
import Folder from "@react-spectrum/s2/icons/Folder";
import Project from "@react-spectrum/s2/icons/Project";
import Images from "@react-spectrum/s2/icons/Images";
import CCLibrary from "@react-spectrum/s2/icons/CCLibrary";
import type { SideNavEntry } from "@/components/SideNav";

export const items: readonly SideNavEntry[] = [
  { id: "overview", label: "Overview", href: "/sidenav?view=overview", icon: <Files /> },
  {
    id: "projects", label: "Projects", icon: <Project />,
    children: [
      { id: "all-projects", label: "All projects", href: "/sidenav?view=all-projects" },
      {
        id: "active-projects", label: "Active projects",
        children: [
          { id: "campaigns", label: "Campaigns", href: "/sidenav?view=campaigns" },
          { id: "product-design", label: "Product design", href: "/sidenav?view=product-design" },
        ],
      },
      { id: "archived", label: "Archived", href: "/sidenav?view=archived" },
    ],
  },
  { id: "tasks", label: "Tasks", href: "/sidenav?view=tasks", icon: <Folder /> },
  { id: "assets", label: "Assets", href: "/sidenav?view=assets", icon: <Images /> },
  { id: "reports", label: "Reports", href: "/sidenav?view=reports", icon: <CCLibrary />, isDisabled: true },
];

export function findLabel(entries: readonly SideNavEntry[], route: string): string | undefined {
  for (const entry of entries) {
    if (entry.href === route) return entry.label;
    const nested = entry.children && findLabel(entry.children, route);
    if (nested) return nested;
  }
}
