import { coverTheme, coverTitle, titleSize, COVER_TEXT } from "@/lib/library/cover";
import type { Book } from "@/lib/library/types";

const PATTERNS = [
  // 8-point star
  "<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><g fill='none' stroke='#f6efdc' stroke-width='1'><rect x='9' y='9' width='22' height='22'/><rect x='9' y='9' width='22' height='22' transform='rotate(45 20 20)'/></g></svg>",
  // lattice
  "<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24'><path d='M0 0L24 24M24 0L0 24' stroke='#f6efdc' stroke-width='1' fill='none'/></svg>",
  // rosette
  "<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'><g fill='none' stroke='#f6efdc' stroke-width='1'><circle cx='16' cy='16' r='11'/><circle cx='16' cy='16' r='5'/></g></svg>",
].map((svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`);

const STAR = "M12 1l2.6 6.4L21 4.5l-2.9 6.5L23 12l-4.9 1 2.9 6.5-6.4-2.9L12 23l-2.6-6.4L3 19.5l2.9-6.5L1 12l4.9-1L3 4.5l6.4 2.9z";

/**
 * A book cover drawn with CSS/SVG only (no images, so no copyright and it works in dark mode too).
 * Size comes from the CSS variable --cw (cover width) set by the parent; everything inside scales with it.
 * The cover is decorative (aria-hidden): the surrounding button/link carries the book's name.
 */
export function BookCover({ book, locale }: { book: Pick<Book, "id" | "category" | "ar" | "en">; locale: string }) {
  const theme = coverTheme(book);
  const title = coverTitle(book, locale);
  const spineRight = locale !== "en"; // Arabic books open from the right
  const spine = spineRight ? "right" : "left";
  const edge = spineRight ? "left" : "right";
  const toward = spineRight ? "to left" : "to right";

  return (
    <div aria-hidden="true" className="relative select-none" style={{ width: "var(--cw)", aspectRatio: "2 / 3", fontSize: "calc(var(--cw) * 0.1)" }}>
      <div
        className="absolute inset-0 overflow-hidden"
        style={{
          borderRadius: "0.2em",
          backgroundImage: `linear-gradient(135deg, ${theme.from}, ${theme.to})`,
          boxShadow: "0 0.6em 1em rgba(0,0,0,0.38), inset 0 0 0 1px rgba(255,255,255,0.07)",
          color: COVER_TEXT,
        }}
      >
        <div className="absolute inset-0" style={{ backgroundImage: PATTERNS[theme.pattern], backgroundSize: "2.8em 2.8em", opacity: 0.1 }} />
        <div className="absolute" style={{ inset: "0.9em", border: `0.08em solid ${theme.accent}`, opacity: 0.7 }} />
        <div className="absolute" style={{ inset: "1.2em", border: `0.04em solid ${theme.accent}`, opacity: 0.35 }} />

        <svg viewBox="0 0 24 24" className="absolute left-1/2 -translate-x-1/2" style={{ top: "1.9em", width: "1.5em", height: "1.5em" }} fill={theme.accent}>
          <path d={STAR} />
        </svg>

        <div
          className="absolute flex items-center justify-center text-center font-display"
          style={{ left: "1.55em", right: "1.55em", top: "3.7em", bottom: "3.7em", fontSize: `${titleSize(title)}em`, lineHeight: 1.4, textWrap: "balance" }}
          lang={locale === "en" ? "en" : "ar"}
          dir={locale === "en" ? "ltr" : "rtl"}
        >
          <span style={{ display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: 5, overflow: "hidden", maxWidth: "100%", overflowWrap: "anywhere" }}>{title}</span>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2" style={{ bottom: "2em", width: "4em", height: "0.08em", background: theme.accent, opacity: 0.7 }} />

        {/* spine, groove and page edge */}
        <div className="absolute top-0 bottom-0" style={{ [spine]: 0, width: "1.1em", backgroundImage: `linear-gradient(${toward}, rgba(0,0,0,0.5), rgba(255,255,255,0.14) 45%, rgba(0,0,0,0.18) 75%, transparent)` }} />
        <div className="absolute top-0 bottom-0" style={{ [spine]: "1.35em", width: "0.07em", background: theme.accent, opacity: 0.45 }} />
        <div className="absolute top-0 bottom-0" style={{ [edge]: 0, width: "0.4em", backgroundImage: `linear-gradient(${spineRight ? "to right" : "to left"}, rgba(255,255,255,0.22), transparent)` }} />
      </div>
    </div>
  );
}
