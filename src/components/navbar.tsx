"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "@/components/icons";

type NavItem = { href: string; label: string };

export function Navbar({
  items,
  name,
  initials,
}: {
  items: NavItem[];
  name: string;
  initials: string;
}) {
  const [active, setActive] = useState(items[0]?.href ?? "");
  const [scrolled, setScrolled] = useState(false);

  // Theo dõi mục đang xem để làm sáng link tương ứng trên menu.
  useEffect(() => {
    const sections = items
      .map((i) => document.querySelector<HTMLElement>(i.href))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));

    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [items]);

  function toggleTheme() {
    const next = !document.documentElement.classList.contains("light");
    document.documentElement.classList.toggle("light", next);
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {}
  }

  return (
    <nav
      className={`sticky top-0 z-20 border-b transition-colors duration-300 ${
        scrolled
          ? "border-line bg-canvas/80 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-8 py-3.5">
        <a href="#home" className="group flex items-center gap-2.5">
          <span className="logo-mark font-mono text-xl font-extrabold tracking-tight">
            {initials}
          </span>
          <span className="font-mono text-sm font-bold">{name}</span>
        </a>

        <div className="order-last -mx-1 flex w-full gap-1 overflow-x-auto px-1 pb-1 md:order-0 md:mx-0 md:w-auto md:px-0 md:pb-0">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-pill ${active === item.href ? "is-active" : ""}`}
              aria-current={active === item.href ? "true" : undefined}
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          className="icon-btn"
          aria-label="Toggle light and dark mode"
        >
          {/* CSS chọn icon theo giao diện hiện tại (html.light) */}
          <SunIcon className="theme-icon-dark" />
          <MoonIcon className="theme-icon-light" />
        </button>
      </div>
    </nav>
  );
}
