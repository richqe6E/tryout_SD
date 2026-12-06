CREATE TYPE "public"."proctor_event_type" AS ENUM('tab_switch', 'window_blur', 'split_screen', 'fullscreen_exit', 'copy_attempt');--> statement-breakpoint
CREATE TYPE "public"."question_type" AS ENUM('pg', 'isian', 'esai');--> statement-breakpoint
CREATE TYPE "public"."user_role" AS ENUM('student', 'admin');--> statement-breakpoint
ALTER TYPE "public"."submit_reason" ADD VALUE 'cheat_limit';--> statement-breakpoint
ALTER TYPE "public"."submit_reason" ADD VALUE 'admin_forced';--> statement-breakpoint
CREATE TABLE "proctoring_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"session_id" uuid NOT NULL,
	"user_id" uuid NOT NULL,
	"event_type" "proctor_event_type" NOT NULL,
	"detail" text DEFAULT '' NOT NULL,
	"warning_number" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "answers" ADD COLUMN "text_answer" text;--> statement-breakpoint
ALTER TABLE "answers" ADD COLUMN "similarity_percent" smallint;--> statement-breakpoint
ALTER TABLE "answers" ADD COLUMN "analysis_summary" text;--> statement-breakpoint
ALTER TABLE "answers" ADD COLUMN "earned_points" integer;--> statement-breakpoint
ALTER TABLE "answers" ADD COLUMN "max_points" integer;--> statement-breakpoint
ALTER TABLE "answers" ADD COLUMN "reviewed_by_admin" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "questions" ADD COLUMN "question_type" "question_type" DEFAULT 'pg' NOT NULL;--> statement-breakpoint
ALTER TABLE "questions" ADD COLUMN "kisi_number" smallint;--> statement-breakpoint
ALTER TABLE "questions" ADD COLUMN "bab" text;--> statement-breakpoint
ALTER TABLE "questions" ADD COLUMN "cognitive_level" text;--> statement-breakpoint
ALTER TABLE "questions" ADD COLUMN "indicator" text;--> statement-breakpoint
ALTER TABLE "questions" ADD COLUMN "stimulus_text" text;--> statement-breakpoint
ALTER TABLE "questions" ADD COLUMN "visual_key" text;--> statement-breakpoint
ALTER TABLE "questions" ADD COLUMN "accepted_answers" text[];--> statement-breakpoint
ALTER TABLE "questions" ADD COLUMN "model_answer" text;--> statement-breakpoint
ALTER TABLE "questions" ADD COLUMN "rubric_json" text;--> statement-breakpoint
ALTER TABLE "questions" ADD COLUMN "max_points" smallint DEFAULT 1 NOT NULL;--> statement-breakpoint
ALTER TABLE "tryout_sessions" ADD COLUMN "violation_count" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "tryout_sessions" ADD COLUMN "cheat_flagged" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "tryout_sessions" ADD COLUMN "split_screen_detected" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "tryout_sessions" ADD COLUMN "last_heartbeat_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "tryout_sessions" ADD COLUMN "exam_mode" boolean DEFAULT true NOT NULL;--> statement-breakpoint
ALTER TABLE "tryout_sessions" ADD COLUMN "device_info" text;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "username" text;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "role" "user_role" DEFAULT 'student' NOT NULL;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "class_name" text DEFAULT 'Kelas 5' NOT NULL;--> statement-breakpoint
ALTER TABLE "proctoring_events" ADD CONSTRAINT "proctoring_events_session_id_tryout_sessions_id_fk" FOREIGN KEY ("session_id") REFERENCES "public"."tryout_sessions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "proctoring_events" ADD CONSTRAINT "proctoring_events_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "proctoring_events_session_idx" ON "proctoring_events" USING btree ("session_id","created_at" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "proctoring_events_user_idx" ON "proctoring_events" USING btree ("user_id","created_at" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "tryout_sessions_status_started_idx" ON "tryout_sessions" USING btree ("status","started_at" DESC NULLS LAST);--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_username_unique" UNIQUE("username");
--> statement-breakpoint
ALTER TABLE "public"."users" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "public"."user_settings" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "public"."auth_sessions" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "public"."auth_accounts" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "public"."auth_verifications" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "public"."subjects" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "public"."questions" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "public"."options" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "public"."tryout_sessions" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "public"."session_questions" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "public"."answers" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "public"."proctoring_events" ENABLE ROW LEVEL SECURITY;
