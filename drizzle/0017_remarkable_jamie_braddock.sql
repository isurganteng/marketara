CREATE SCHEMA "engagement";
--> statement-breakpoint
CREATE TYPE "engagement"."business_license_status" AS ENUM('active', 'expiring', 'expired', 'revoked');--> statement-breakpoint
CREATE TYPE "engagement"."community_comment_status" AS ENUM('visible', 'hidden');--> statement-breakpoint
CREATE TYPE "engagement"."community_event_status" AS ENUM('draft', 'published', 'ongoing', 'completed', 'cancelled');--> statement-breakpoint
CREATE TYPE "engagement"."community_event_type" AS ENUM('workshop', 'training', 'bazaar', 'meeting', 'webinar', 'other');--> statement-breakpoint
CREATE TYPE "engagement"."community_group_status" AS ENUM('active', 'inactive', 'archived');--> statement-breakpoint
CREATE TYPE "engagement"."community_group_type" AS ENUM('community', 'association', 'cooperative', 'forum', 'program');--> statement-breakpoint
CREATE TYPE "engagement"."community_member_role" AS ENUM('member', 'moderator', 'admin');--> statement-breakpoint
CREATE TYPE "engagement"."community_member_status" AS ENUM('active', 'inactive', 'pending');--> statement-breakpoint
CREATE TYPE "engagement"."community_post_status" AS ENUM('draft', 'published', 'hidden');--> statement-breakpoint
CREATE TYPE "engagement"."community_post_type" AS ENUM('announcement', 'discussion', 'question', 'event');--> statement-breakpoint
CREATE TYPE "engagement"."event_registration_status" AS ENUM('registered', 'confirmed', 'attended', 'cancelled', 'no_show');--> statement-breakpoint
CREATE TYPE "engagement"."government_agency_level" AS ENUM('national', 'provincial', 'city', 'district');--> statement-breakpoint
CREATE TYPE "engagement"."government_program_status" AS ENUM('draft', 'open', 'closed', 'archived');--> statement-breakpoint
CREATE TYPE "engagement"."government_program_type" AS ENUM('subsidy', 'training', 'grant', 'licensing', 'certification', 'other');--> statement-breakpoint
CREATE TYPE "engagement"."program_application_status" AS ENUM('draft', 'submitted', 'under_review', 'approved', 'rejected', 'disbursed');--> statement-breakpoint
CREATE TYPE "engagement"."regulatory_report_status" AS ENUM('draft', 'submitted', 'accepted', 'rejected');--> statement-breakpoint
CREATE TYPE "engagement"."regulatory_report_type" AS ENUM('tax', 'permit', 'occupancy', 'food_safety', 'environment', 'other');--> statement-breakpoint
CREATE TABLE "engagement"."business_licenses" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"agency_id" uuid,
	"merchant_id" uuid NOT NULL,
	"license_number" varchar(128) NOT NULL,
	"license_type" varchar(120) NOT NULL,
	"issued_at" date,
	"expires_at" date,
	"status" "engagement"."business_license_status" DEFAULT 'active' NOT NULL,
	"document_url" varchar(512),
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "engagement"."community_comments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"post_id" uuid NOT NULL,
	"author_user_id" uuid,
	"parent_id" uuid,
	"content" text NOT NULL,
	"status" "engagement"."community_comment_status" DEFAULT 'visible' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "engagement"."community_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"group_id" uuid,
	"merchant_id" uuid,
	"title" varchar(255) NOT NULL,
	"description" text,
	"event_type" "engagement"."community_event_type" DEFAULT 'workshop' NOT NULL,
	"status" "engagement"."community_event_status" DEFAULT 'draft' NOT NULL,
	"starts_at" timestamp with time zone NOT NULL,
	"ends_at" timestamp with time zone,
	"location" varchar(255),
	"is_online" boolean DEFAULT false NOT NULL,
	"capacity" integer,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "engagement"."community_groups" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"code" varchar(64) NOT NULL,
	"name" varchar(255) NOT NULL,
	"description" text,
	"type" "engagement"."community_group_type" DEFAULT 'community' NOT NULL,
	"status" "engagement"."community_group_status" DEFAULT 'active' NOT NULL,
	"market_id" uuid,
	"merchant_id" uuid,
	"member_count" integer DEFAULT 0 NOT NULL,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "engagement"."community_members" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"group_id" uuid NOT NULL,
	"user_id" uuid,
	"merchant_id" uuid,
	"role" "engagement"."community_member_role" DEFAULT 'member' NOT NULL,
	"status" "engagement"."community_member_status" DEFAULT 'active' NOT NULL,
	"joined_at" timestamp with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "engagement"."community_posts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"group_id" uuid NOT NULL,
	"author_user_id" uuid,
	"type" "engagement"."community_post_type" DEFAULT 'discussion' NOT NULL,
	"status" "engagement"."community_post_status" DEFAULT 'published' NOT NULL,
	"title" varchar(255) NOT NULL,
	"content" text,
	"is_pinned" boolean DEFAULT false NOT NULL,
	"published_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "engagement"."event_registrations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"event_id" uuid NOT NULL,
	"user_id" uuid,
	"merchant_id" uuid,
	"status" "engagement"."event_registration_status" DEFAULT 'registered' NOT NULL,
	"registered_at" timestamp with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "engagement"."government_agencies" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"code" varchar(64) NOT NULL,
	"name" varchar(255) NOT NULL,
	"level" "engagement"."government_agency_level" DEFAULT 'city' NOT NULL,
	"sector" varchar(120),
	"description" text,
	"contact_email" varchar(255),
	"contact_phone" varchar(32),
	"website" varchar(512),
	"address" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "engagement"."government_programs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"agency_id" uuid NOT NULL,
	"code" varchar(64) NOT NULL,
	"name" varchar(255) NOT NULL,
	"description" text,
	"program_type" "engagement"."government_program_type" DEFAULT 'subsidy' NOT NULL,
	"budget" numeric(18, 2) DEFAULT '0' NOT NULL,
	"currency" varchar(3) DEFAULT 'IDR' NOT NULL,
	"quota" integer,
	"open_at" date,
	"close_at" date,
	"status" "engagement"."government_program_status" DEFAULT 'draft' NOT NULL,
	"requirements" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "engagement"."program_applications" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"program_id" uuid NOT NULL,
	"merchant_id" uuid NOT NULL,
	"application_number" varchar(32) NOT NULL,
	"status" "engagement"."program_application_status" DEFAULT 'draft' NOT NULL,
	"submitted_at" timestamp with time zone,
	"reviewed_at" timestamp with time zone,
	"approved_amount" numeric(18, 2),
	"reviewer_notes" text,
	"documents" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "engagement"."regulatory_reports" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"agency_id" uuid,
	"merchant_id" uuid,
	"market_id" uuid,
	"report_number" varchar(32) NOT NULL,
	"report_type" "engagement"."regulatory_report_type" DEFAULT 'other' NOT NULL,
	"period_start" date,
	"period_end" date,
	"status" "engagement"."regulatory_report_status" DEFAULT 'draft' NOT NULL,
	"submitted_at" timestamp with time zone,
	"notes" text,
	"attachments" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "engagement"."business_licenses" ADD CONSTRAINT "business_licenses_agency_id_government_agencies_id_fk" FOREIGN KEY ("agency_id") REFERENCES "engagement"."government_agencies"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."business_licenses" ADD CONSTRAINT "business_licenses_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."community_comments" ADD CONSTRAINT "community_comments_post_id_community_posts_id_fk" FOREIGN KEY ("post_id") REFERENCES "engagement"."community_posts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."community_comments" ADD CONSTRAINT "community_comments_author_user_id_users_id_fk" FOREIGN KEY ("author_user_id") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."community_events" ADD CONSTRAINT "community_events_group_id_community_groups_id_fk" FOREIGN KEY ("group_id") REFERENCES "engagement"."community_groups"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."community_events" ADD CONSTRAINT "community_events_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."community_events" ADD CONSTRAINT "community_events_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."community_groups" ADD CONSTRAINT "community_groups_market_id_markets_id_fk" FOREIGN KEY ("market_id") REFERENCES "core"."markets"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."community_groups" ADD CONSTRAINT "community_groups_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."community_groups" ADD CONSTRAINT "community_groups_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."community_members" ADD CONSTRAINT "community_members_group_id_community_groups_id_fk" FOREIGN KEY ("group_id") REFERENCES "engagement"."community_groups"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."community_members" ADD CONSTRAINT "community_members_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "core"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."community_members" ADD CONSTRAINT "community_members_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."community_posts" ADD CONSTRAINT "community_posts_group_id_community_groups_id_fk" FOREIGN KEY ("group_id") REFERENCES "engagement"."community_groups"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."community_posts" ADD CONSTRAINT "community_posts_author_user_id_users_id_fk" FOREIGN KEY ("author_user_id") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."event_registrations" ADD CONSTRAINT "event_registrations_event_id_community_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "engagement"."community_events"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."event_registrations" ADD CONSTRAINT "event_registrations_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "core"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."event_registrations" ADD CONSTRAINT "event_registrations_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."government_programs" ADD CONSTRAINT "government_programs_agency_id_government_agencies_id_fk" FOREIGN KEY ("agency_id") REFERENCES "engagement"."government_agencies"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."government_programs" ADD CONSTRAINT "government_programs_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."program_applications" ADD CONSTRAINT "program_applications_program_id_government_programs_id_fk" FOREIGN KEY ("program_id") REFERENCES "engagement"."government_programs"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."program_applications" ADD CONSTRAINT "program_applications_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."program_applications" ADD CONSTRAINT "program_applications_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."regulatory_reports" ADD CONSTRAINT "regulatory_reports_agency_id_government_agencies_id_fk" FOREIGN KEY ("agency_id") REFERENCES "engagement"."government_agencies"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."regulatory_reports" ADD CONSTRAINT "regulatory_reports_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."regulatory_reports" ADD CONSTRAINT "regulatory_reports_market_id_markets_id_fk" FOREIGN KEY ("market_id") REFERENCES "core"."markets"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "engagement"."regulatory_reports" ADD CONSTRAINT "regulatory_reports_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "business_licenses_number_uq" ON "engagement"."business_licenses" USING btree ("license_number");--> statement-breakpoint
CREATE INDEX "business_licenses_merchant_idx" ON "engagement"."business_licenses" USING btree ("merchant_id");--> statement-breakpoint
CREATE INDEX "business_licenses_status_idx" ON "engagement"."business_licenses" USING btree ("status");--> statement-breakpoint
CREATE INDEX "business_licenses_expiry_idx" ON "engagement"."business_licenses" USING btree ("expires_at");--> statement-breakpoint
CREATE INDEX "community_comments_post_idx" ON "engagement"."community_comments" USING btree ("post_id");--> statement-breakpoint
CREATE INDEX "community_comments_parent_idx" ON "engagement"."community_comments" USING btree ("parent_id");--> statement-breakpoint
CREATE INDEX "community_comments_status_idx" ON "engagement"."community_comments" USING btree ("status");--> statement-breakpoint
CREATE INDEX "community_events_group_idx" ON "engagement"."community_events" USING btree ("group_id");--> statement-breakpoint
CREATE INDEX "community_events_status_idx" ON "engagement"."community_events" USING btree ("status");--> statement-breakpoint
CREATE INDEX "community_events_start_idx" ON "engagement"."community_events" USING btree ("starts_at");--> statement-breakpoint
CREATE UNIQUE INDEX "community_groups_code_uq" ON "engagement"."community_groups" USING btree ("code");--> statement-breakpoint
CREATE INDEX "community_groups_status_idx" ON "engagement"."community_groups" USING btree ("status");--> statement-breakpoint
CREATE INDEX "community_groups_market_idx" ON "engagement"."community_groups" USING btree ("market_id");--> statement-breakpoint
CREATE INDEX "community_groups_merchant_idx" ON "engagement"."community_groups" USING btree ("merchant_id");--> statement-breakpoint
CREATE INDEX "community_members_group_idx" ON "engagement"."community_members" USING btree ("group_id");--> statement-breakpoint
CREATE INDEX "community_members_user_idx" ON "engagement"."community_members" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "community_members_merchant_idx" ON "engagement"."community_members" USING btree ("merchant_id");--> statement-breakpoint
CREATE INDEX "community_members_status_idx" ON "engagement"."community_members" USING btree ("status");--> statement-breakpoint
CREATE INDEX "community_posts_group_idx" ON "engagement"."community_posts" USING btree ("group_id");--> statement-breakpoint
CREATE INDEX "community_posts_status_idx" ON "engagement"."community_posts" USING btree ("status");--> statement-breakpoint
CREATE INDEX "community_posts_type_idx" ON "engagement"."community_posts" USING btree ("type");--> statement-breakpoint
CREATE INDEX "community_posts_published_idx" ON "engagement"."community_posts" USING btree ("published_at");--> statement-breakpoint
CREATE UNIQUE INDEX "event_registrations_event_user_uq" ON "engagement"."event_registrations" USING btree ("event_id","user_id");--> statement-breakpoint
CREATE INDEX "event_registrations_event_idx" ON "engagement"."event_registrations" USING btree ("event_id");--> statement-breakpoint
CREATE INDEX "event_registrations_merchant_idx" ON "engagement"."event_registrations" USING btree ("merchant_id");--> statement-breakpoint
CREATE INDEX "event_registrations_status_idx" ON "engagement"."event_registrations" USING btree ("status");--> statement-breakpoint
CREATE UNIQUE INDEX "government_agencies_code_uq" ON "engagement"."government_agencies" USING btree ("code");--> statement-breakpoint
CREATE INDEX "government_agencies_level_idx" ON "engagement"."government_agencies" USING btree ("level");--> statement-breakpoint
CREATE INDEX "government_agencies_sector_idx" ON "engagement"."government_agencies" USING btree ("sector");--> statement-breakpoint
CREATE UNIQUE INDEX "government_programs_code_uq" ON "engagement"."government_programs" USING btree ("code");--> statement-breakpoint
CREATE INDEX "government_programs_agency_idx" ON "engagement"."government_programs" USING btree ("agency_id");--> statement-breakpoint
CREATE INDEX "government_programs_status_idx" ON "engagement"."government_programs" USING btree ("status");--> statement-breakpoint
CREATE INDEX "government_programs_type_idx" ON "engagement"."government_programs" USING btree ("program_type");--> statement-breakpoint
CREATE UNIQUE INDEX "program_applications_number_uq" ON "engagement"."program_applications" USING btree ("application_number");--> statement-breakpoint
CREATE INDEX "program_applications_program_idx" ON "engagement"."program_applications" USING btree ("program_id");--> statement-breakpoint
CREATE INDEX "program_applications_merchant_idx" ON "engagement"."program_applications" USING btree ("merchant_id");--> statement-breakpoint
CREATE INDEX "program_applications_status_idx" ON "engagement"."program_applications" USING btree ("status");--> statement-breakpoint
CREATE UNIQUE INDEX "regulatory_reports_number_uq" ON "engagement"."regulatory_reports" USING btree ("report_number");--> statement-breakpoint
CREATE INDEX "regulatory_reports_merchant_idx" ON "engagement"."regulatory_reports" USING btree ("merchant_id");--> statement-breakpoint
CREATE INDEX "regulatory_reports_market_idx" ON "engagement"."regulatory_reports" USING btree ("market_id");--> statement-breakpoint
CREATE INDEX "regulatory_reports_type_idx" ON "engagement"."regulatory_reports" USING btree ("report_type");--> statement-breakpoint
CREATE INDEX "regulatory_reports_status_idx" ON "engagement"."regulatory_reports" USING btree ("status");