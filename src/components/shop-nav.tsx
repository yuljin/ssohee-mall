"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function ShopNav() {
  const path = usePathname();
  return (
    <nav className="desktop-nav" aria-label="주요 메뉴">
      {Object.entries({ "/": "이번 주", "/archive": "지난 한 벌", "/about": "이용 안내" }).map(([href, label]) =>
        <Link key={href} href={href} aria-current={href === path ? "page" : undefined}>{label}</Link>
      )}
    </nav>
  );
}
