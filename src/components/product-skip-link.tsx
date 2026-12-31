"use client";

import { usePathname } from "next/navigation";

export function ProductSkipLink() {
  const pathname = usePathname();
  if (pathname !== "/" && pathname !== "/archive") return null;

  return (
    <a className="product-skip" href="#product-results">
      상품 결과 바로가기
    </a>
  );
}
