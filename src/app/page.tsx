"use client";

import { Container } from "@/components/Layout";
import { Link } from "@react-spectrum/s2/Link";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

const pages = [
  { label: "Navbar", href: "/navbar" },
  { label: "SideNav", href: "/sidenav" },
  { label: "Login", href: "/login" },
  { label: "Home · Creative Agent", href: "/home" },
  { label: "Home · User", href: "/home/user" },
  { label: "Home · Leader", href: "/home/leader" },
  { label: "Home · Admin", href: "/home/admin" },
  { label: "Messages", href: "/messages" },
  { label: "Notifications", href: "/notifications" },
  { label: "Action Menu", href: "/action-menu" },
  { label: "Picker", href: "/picker" },
  { label: "Showcase Card", href: "/showcase-card" },
  { label: "Operational Attention", href: "/operational-attention" },
];

export default function PlaygroundPage() {
  return (
    <Container variant="compact" className="flex-1 py-8">
      <h1 className={style({ font: "title-xl" })}>UI Playground</h1>
      <p className={`mt-2 ${style({ font: "body", color: "gray-700" })}`}>
        Creative Universe · Component previews
      </p>
      <nav aria-label="Component previews" className="mt-6">
        <ul className="m-0 flex list-none flex-col gap-4 p-0">
          {pages.map(page => (
            <li key={page.href}>
              <Link href={page.href}>{page.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </Container>
  );
}
