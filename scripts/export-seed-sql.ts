import fs from "node:fs";
import path from "node:path";
import { hashPassword } from "better-auth/crypto";
import { SD5_SEM1_MODULES } from "../src/db/seed-data/sd5-sem1";
import { usernameToInternalEmail } from "../src/lib/auth/internal-email";

function esc(v: string | null | undefined): string {
  if (v == null) return "NULL";
  return `'${v.replace(/'/g, "''")}'`;
}

function escArr(arr: string[] | undefined): string {
  if (!arr || arr.length === 0) return "NULL";
  return `ARRAY[${arr.map((s) => esc(s)).join(",")}]::text[]`;
}

async function main() {
  const outDir =
    process.argv[2] ??
    "C:/Users/rikyr/.gemini/antigravity/brain/47741d5f-7654-422c-afad-52b8f23e23b0/scratch/seed_sql";
  fs.mkdirSync(outDir, { recursive: true });

  const adminPassword = process.env.ADMIN_INITIAL_PASSWORD?.trim() || "admin123456";
  const adminHash = await hashPassword(adminPassword);
  const adminEmail = usernameToInternalEmail("admin");
  const c0: string[] = [];
  for (const mod of SD5_SEM1_MODULES) {
    c0.push(
      `INSERT INTO public.subjects (slug, name, description, position, is_active) VALUES (${esc(mod.slug)}, ${esc(mod.name)}, ${esc(mod.description)}, ${mod.position}, true) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, position = EXCLUDED.position, is_active = true;`,
    );
  }
  c0.push(`DO $$
DECLARE v_uid uuid;
BEGIN
  SELECT id INTO v_uid FROM public.users WHERE username = 'admin';
  IF v_uid IS NULL THEN
    INSERT INTO public.users (name, username, role, class_name, email)
    VALUES ('Guru / Admin', 'admin', 'admin', 'Guru', ${esc(adminEmail)})
    RETURNING id INTO v_uid;
    INSERT INTO public.user_settings (user_id) VALUES (v_uid) ON CONFLICT DO NOTHING;
    INSERT INTO public.auth_accounts (user_id, account_id, provider_id, password)
    VALUES (v_uid, v_uid::text, 'credential', ${esc(adminHash)}) ON CONFLICT DO NOTHING;
  END IF;
END $$;`);
  fs.writeFileSync(path.join(outDir, "00_subjects_admin.sql"), c0.join("\n"));

  SD5_SEM1_MODULES.forEach((mod, idx) => {
    const lines: string[] = [];
    for (const q of mod.questions) {
      const maxPts = q.maxPoints ?? (q.questionType === "esai" ? 4 : q.questionType === "isian" ? 2 : 1);
      const rubricJson = q.rubric ? JSON.stringify(q.rubric) : null;
      const optSql = (q.options ?? [])
        .map(
          (o, pos) =>
            `INSERT INTO public.options (question_id, option_text, is_correct, position, explanation) VALUES (v_qid, ${esc(o.text)}, ${o.isCorrect ? "true" : "false"}, ${pos}, ${esc(o.explanation ?? null)}) ON CONFLICT DO NOTHING;`,
        )
        .join("\n    ");

      const optBlock = optSql
        ? `\n  IF v_qid IS NOT NULL THEN\n    ${optSql}\n  END IF;`
        : "";

      lines.push(`DO $$
DECLARE v_sid uuid; v_qid uuid;
BEGIN
  SELECT id INTO v_sid FROM public.subjects WHERE slug = ${esc(mod.slug)};
  INSERT INTO public.questions (subject_id, question_text, question_type, kisi_number, bab, cognitive_level, indicator, stimulus_text, visual_key, accepted_answers, model_answer, rubric_json, max_points, difficulty, explanation, is_active)
  VALUES (v_sid, ${esc(q.questionText)}, ${esc(q.questionType)}::public.question_type, ${q.kisiNumber}, ${esc(q.bab)}, ${esc(q.cognitiveLevel)}, ${esc(q.indicator)}, ${esc(q.stimulusText ?? null)}, ${esc(q.visualKey ?? null)}, ${escArr(q.acceptedAnswers)}, ${esc(q.modelAnswer ?? null)}, ${esc(rubricJson)}, ${maxPts}, ${esc(q.difficulty)}::public.difficulty, ${esc(q.explanation)}, true)
  ON CONFLICT DO NOTHING
  RETURNING id INTO v_qid;${optBlock}
END $$;`);
    }
    const partA = lines.slice(0, 12).join("\n");
    const partB = lines.slice(12).join("\n");
    fs.writeFileSync(path.join(outDir, `0${idx + 1}a_${mod.slug}.sql`), partA);
    if (partB) {
      fs.writeFileSync(path.join(outDir, `0${idx + 1}b_${mod.slug}.sql`), partB);
    }
  });

  console.log("Generated 7 SQL files in", outDir);
}

main();
