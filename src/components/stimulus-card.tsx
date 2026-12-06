import { BookOpenText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "cn";

const HEADER_LINE_RE = /^(TEKS\s+\d+|DAFTAR\s+MENU|Langkah\s+acak|Dialog|Percakapan|Bacaan)/i;

function splitStimulus(raw: string): { heading: string; body: string } {
  const lines = raw.trim().split("\n");
  if (lines.length > 1 && HEADER_LINE_RE.test(lines[0].trim())) {
    return {
      heading: lines[0].trim().replace(/:$/, ""),
      body: lines.slice(1).join("\n").trim(),
    };
  }
  return {
    heading: "Bacaan / Data Pendukung",
    body: raw.trim(),
  };
}

/**
 * Kartu bacaan/stimulus terstruktur untuk cerita, dialog, daftar menu, atau langkah acak.
 * Menggunakan bobot font normal/medium agar nyaman dibaca di HP maupun layar lebar.
 */
export function StimulusCard({ text, className }: { text: string; className?: string }) {
  const { heading, body } = splitStimulus(text);
  const paragraphs = body
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <Card
      size="sm"
      className={cn(
        "gap-2.5 rounded-2xl border border-play-blue/25 bg-play-blue-soft/35 py-3.5 shadow-none ring-0 sm:py-4",
        className,
      )}
    >
      <CardHeader className="px-4 sm:px-5">
        <CardTitle className="flex items-center gap-2 text-xs font-extrabold tracking-wide text-play-blue-ink uppercase sm:text-[13px]">
          <BookOpenText aria-hidden="true" className="size-4 shrink-0" />
          <span>{heading}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2 px-4 sm:px-5">
        {paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className="text-[var(--text-reading)] leading-[1.7] font-medium whitespace-pre-line [overflow-wrap:anywhere] text-foreground"
          >
            {paragraph}
          </p>
        ))}
      </CardContent>
    </Card>
  );
}
