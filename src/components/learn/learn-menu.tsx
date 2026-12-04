"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { TOPICS } from "@/lib/learn/topics";
import { tx } from "@/lib/learn/types";
import { TopicIcon } from "./topic-icon";

/**
 * "Learn Islam" dropdown for the desktop header. The nav strip scrolls
 * (overflow:auto), which would clip an absolutely positioned menu, so the panel is
 * portalled to <body> and positioned with `fixed` from the trigger's rectangle.
 */
export function LearnMenu() {
  const t = useTranslations("learn");
  const tNav = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const active = pathname.startsWith("/learn");

  const show = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    const r = btn.current?.getBoundingClientRect();
    if (r) {
      const width = 340;
      const left = locale === "ar" ? Math.max(8, r.right - width) : Math.min(window.innerWidth - width - 8, r.left);
      setPos({ top: r.bottom + 6, left });
    }
    setOpen(true);
  };
  const hideSoon = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 140);
  };

  // close on outside click / Escape / scroll / route change
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const n = e.target as Node;
      if (!btn.current?.contains(n) && !panel.current?.contains(n)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    const onScroll = () => setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [open]);

  return (
    <>
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-current={active ? "page" : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onMouseEnter={show}
        onMouseLeave={hideSoon}
        className={`inline-flex items-center gap-1 whitespace-nowrap border-b-2 py-1.5 text-[0.925rem] font-medium transition-colors ${
          active || open ? "border-[var(--accent)] text-white" : "border-transparent text-white/85 hover:border-[var(--accent)] hover:text-white"
        }`}
      >
        {tNav("learn")}
        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>

      {open && pos && typeof document !== "undefined" &&
        createPortal(
          <div
            ref={panel}
            onMouseEnter={show}
            onMouseLeave={hideSoon}
            style={{ position: "fixed", top: pos.top, left: pos.left, width: 340 }}
            dir={locale === "ar" ? "rtl" : "ltr"}
            className="z-50 animate-[learnMenuIn_0.18s_ease-out] rounded-2xl border border-border bg-surface p-2 shadow-2xl"
          >
            <style>{`@keyframes learnMenuIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}`}</style>
            <Link
              href="/learn"
              onClick={() => setOpen(false)}
              className="mb-1 flex items-center justify-between rounded-xl bg-primary-subtle px-3 py-2 text-sm font-bold text-primary-deep hover:opacity-90"
            >
              {t("menuAll")}
            </Link>
            <ul>
              {TOPICS.map((topic) => (
                <li key={topic.slug}>
                  <Link
                    href={`/learn/${topic.slug}`}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === `/learn/${topic.slug}` ? "page" : undefined}
                    className="group flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-ink transition-colors hover:bg-primary-subtle aria-[current=page]:bg-primary-subtle"
                  >
                    <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-surface-raised text-primary-deep transition-transform group-hover:scale-110">
                      <TopicIcon icon={topic.icon} className="h-4 w-4" />
                    </span>
                    <span className="flex-1">{tx(topic.title, locale)}</span>
                    {topic.status === "soon" && <span className="rounded-full bg-surface-raised px-2 py-0.5 text-[10px] text-ink-muted">{t("soon")}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>,
          document.body,
        )}
    </>
  );
}
