"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { FileDown } from "lucide-react";

/** Opens the browser's print dialog, where "Save as PDF" produces a PDF of the page (site header/footer are hidden when printing). */
export function PrintButton() {
  const t = useTranslations("library");
  const last = useRef(0);
  return (
    <button
      type="button"
      onClick={() => {
        // one dialog per click (a click replayed during hydration must not open it twice)
        if (Date.now() - last.current < 1500) return;
        last.current = Date.now();
        window.print();
      }}
      title={t("pdfHint")}
      className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm text-ink transition-colors hover:border-primary/40 hover:text-primary print:hidden"
    >
      <FileDown aria-hidden="true" className="h-4 w-4" />
      {t("saveAsPdf")}
    </button>
  );
}
