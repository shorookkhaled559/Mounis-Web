import { NextRequest, NextResponse } from "next/server";
import { isTafsirId, searchTafsir, type TafsirHit } from "@/lib/library/tafsir";

export interface TafsirSearchResponse {
  query: string;
  hits: TafsirHit[];
  truncated: boolean;
}

export async function GET(request: NextRequest) {
  const book = request.nextUrl.searchParams.get("book") ?? "";
  const query = (request.nextUrl.searchParams.get("q") ?? "").trim().slice(0, 60);
  if (!isTafsirId(book)) return NextResponse.json({ error: "unknown book" }, { status: 400 });
  const { hits, truncated } = await searchTafsir(book, query);
  // The texts never change, so answers can be cached hard.
  return NextResponse.json<TafsirSearchResponse>(
    { query, hits, truncated },
    { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800" } },
  );
}
