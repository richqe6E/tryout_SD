import {
  BookOpenText,
  Calculator,
  FlaskConical,
  Languages,
  Palette,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { cn } from "cn";

const SUBJECT_ICON: Record<string, { icon: LucideIcon; tone: string }> = {
  "bahasa-inggris": {
    icon: Languages,
    tone: "bg-play-gold-soft text-play-gold-ink ring-1 ring-play-gold/30",
  },
  "bahasa-indonesia": {
    icon: BookOpenText,
    tone: "bg-subject-rose-soft text-subject-rose-ink ring-1 ring-subject-rose-ink/15",
  },
  ipas: {
    icon: FlaskConical,
    tone: "bg-play-green-soft text-play-green-ink ring-1 ring-play-green/30",
  },
  ipa: {
    icon: FlaskConical,
    tone: "bg-play-green-soft text-play-green-ink ring-1 ring-play-green/30",
  },
  matematika: {
    icon: Calculator,
    tone: "bg-play-blue-soft text-play-blue-ink ring-1 ring-play-blue/30",
  },
  "pendidikan-pancasila": {
    icon: ShieldCheck,
    tone: "bg-subject-purple-soft text-subject-purple-ink ring-1 ring-subject-purple-ink/15",
  },
  "seni-rupa": {
    icon: Palette,
    tone: "bg-subject-teal-soft text-subject-teal-ink ring-1 ring-subject-teal-ink/15",
  },
};

/** Ikon mata pelajaran dengan 6 identitas warna unik; `tile` menampilkan lencana kotak. */
export function SubjectIcon({
  subjectId,
  tile = false,
  className,
}: {
  subjectId: string;
  tile?: boolean;
  className?: string;
}) {
  const entry = SUBJECT_ICON[subjectId] ?? SUBJECT_ICON.matematika;
  const Icon = entry.icon;
  if (!tile) return <Icon aria-hidden="true" className={cn("size-4 shrink-0", className)} strokeWidth={2.25} />;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-12 shrink-0 items-center justify-center rounded-2xl sm:size-14",
        entry.tone,
        className,
      )}
    >
      <Icon className="size-6 sm:size-7" strokeWidth={2.25} />
    </span>
  );
}
