CREATE SCHEMA "intelligence";
--> statement-breakpoint
CREATE TYPE "intelligence"."dashboard_status" AS ENUM('active', 'inactive');--> statement-breakpoint
CREATE TYPE "intelligence"."insight_severity" AS ENUM('info', 'low', 'medium', 'high', 'critical');--> statement-breakpoint
CREATE TYPE "intelligence"."insight_status" AS ENUM('new', 'reviewed', 'actioned', 'dismissed');--> statement-breakpoint
CREATE TYPE "intelligence"."insight_type" AS ENUM('occupancy', 'revenue', 'traffic', 'tenant', 'trend', 'anomaly', 'benchmark');--> statement-breakpoint
CREATE TYPE "intelligence"."metric_aggregation" AS ENUM('sum', 'avg', 'min', 'max', 'count', 'ratio');--> statement-breakpoint
CREATE TYPE "intelligence"."metric_category" AS ENUM('occupancy', 'revenue', 'traffic', 'tenant', 'operations', 'finance', 'customer', 'other');--> statement-breakpoint
CREATE TYPE "intelligence"."prediction_status" AS ENUM('draft', 'published', 'archived');--> statement-breakpoint
CREATE TYPE "intelligence"."report_status" AS ENUM('draft', 'generating', 'ready', 'failed', 'archived');--> statement-breakpoint
CREATE TYPE "intelligence"."report_type" AS ENUM('daily', 'weekly', 'monthly', 'quarterly', 'yearly', 'custom');--> statement-breakpoint
CREATE TYPE "intelligence"."widget_type" AS ENUM('metric', 'line_chart', 'bar_chart', 'pie_chart', 'table', 'map', 'list');--> statement-breakpoint
CREATE TABLE "intelligence"."dashboard_widgets" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"dashboard_id" uuid NOT NULL,
	"code" varchar(64) NOT NULL,
	"type" "intelligence"."widget_type" DEFAULT 'metric' NOT NULL,
	"title" varchar(255) NOT NULL,
	"metric_id" uuid,
	"config" jsonb,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"width" integer DEFAULT 4 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "intelligence"."dashboards" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid,
	"market_id" uuid,
	"code" varchar(64) NOT NULL,
	"name" varchar(255) NOT NULL,
	"description" text,
	"layout" jsonb,
	"status" "intelligence"."dashboard_status" DEFAULT 'active' NOT NULL,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "intelligence"."market_benchmarks" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid,
	"market_id" uuid,
	"metric_id" uuid NOT NULL,
	"period_date" date NOT NULL,
	"value" numeric(18, 4) NOT NULL,
	"percentile" numeric(5, 2),
	"cohort" varchar(64),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "intelligence"."market_insights" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid,
	"market_id" uuid,
	"type" "intelligence"."insight_type" DEFAULT 'trend' NOT NULL,
	"severity" "intelligence"."insight_severity" DEFAULT 'info' NOT NULL,
	"status" "intelligence"."insight_status" DEFAULT 'new' NOT NULL,
	"title" varchar(255) NOT NULL,
	"summary" text,
	"recommendation" text,
	"period_start" date,
	"period_end" date,
	"confidence" numeric(5, 2),
	"metadata" jsonb,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "intelligence"."market_reports" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid,
	"market_id" uuid,
	"report_number" varchar(32) NOT NULL,
	"title" varchar(255) NOT NULL,
	"report_type" "intelligence"."report_type" DEFAULT 'monthly' NOT NULL,
	"period_start" date,
	"period_end" date,
	"status" "intelligence"."report_status" DEFAULT 'draft' NOT NULL,
	"summary" jsonb,
	"file_url" varchar(512),
	"generated_at" timestamp with time zone,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "intelligence"."metric_definitions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"key" varchar(64) NOT NULL,
	"name" varchar(128) NOT NULL,
	"description" text,
	"category" "intelligence"."metric_category" DEFAULT 'other' NOT NULL,
	"unit" varchar(32),
	"aggregation" "intelligence"."metric_aggregation" DEFAULT 'sum' NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "intelligence"."metric_predictions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid,
	"market_id" uuid,
	"metric_id" uuid NOT NULL,
	"horizon_date" date NOT NULL,
	"predicted_value" numeric(18, 4) NOT NULL,
	"lower_bound" numeric(18, 4),
	"upper_bound" numeric(18, 4),
	"model" varchar(64) DEFAULT 'manual' NOT NULL,
	"confidence" numeric(5, 2),
	"status" "intelligence"."prediction_status" DEFAULT 'draft' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "intelligence"."metric_snapshots" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid,
	"market_id" uuid,
	"metric_id" uuid NOT NULL,
	"period_date" date NOT NULL,
	"value" numeric(18, 4) NOT NULL,
	"dimension" jsonb,
	"source" varchar(64) DEFAULT 'manual' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "intelligence"."dashboard_widgets" ADD CONSTRAINT "dashboard_widgets_dashboard_id_dashboards_id_fk" FOREIGN KEY ("dashboard_id") REFERENCES "intelligence"."dashboards"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "intelligence"."dashboard_widgets" ADD CONSTRAINT "dashboard_widgets_metric_id_metric_definitions_id_fk" FOREIGN KEY ("metric_id") REFERENCES "intelligence"."metric_definitions"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "intelligence"."dashboards" ADD CONSTRAINT "dashboards_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "intelligence"."dashboards" ADD CONSTRAINT "dashboards_market_id_markets_id_fk" FOREIGN KEY ("market_id") REFERENCES "core"."markets"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "intelligence"."dashboards" ADD CONSTRAINT "dashboards_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "intelligence"."market_benchmarks" ADD CONSTRAINT "market_benchmarks_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "intelligence"."market_benchmarks" ADD CONSTRAINT "market_benchmarks_market_id_markets_id_fk" FOREIGN KEY ("market_id") REFERENCES "core"."markets"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "intelligence"."market_benchmarks" ADD CONSTRAINT "market_benchmarks_metric_id_metric_definitions_id_fk" FOREIGN KEY ("metric_id") REFERENCES "intelligence"."metric_definitions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "intelligence"."market_insights" ADD CONSTRAINT "market_insights_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "intelligence"."market_insights" ADD CONSTRAINT "market_insights_market_id_markets_id_fk" FOREIGN KEY ("market_id") REFERENCES "core"."markets"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "intelligence"."market_reports" ADD CONSTRAINT "market_reports_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "intelligence"."market_reports" ADD CONSTRAINT "market_reports_market_id_markets_id_fk" FOREIGN KEY ("market_id") REFERENCES "core"."markets"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "intelligence"."market_reports" ADD CONSTRAINT "market_reports_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "intelligence"."metric_predictions" ADD CONSTRAINT "metric_predictions_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "intelligence"."metric_predictions" ADD CONSTRAINT "metric_predictions_market_id_markets_id_fk" FOREIGN KEY ("market_id") REFERENCES "core"."markets"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "intelligence"."metric_predictions" ADD CONSTRAINT "metric_predictions_metric_id_metric_definitions_id_fk" FOREIGN KEY ("metric_id") REFERENCES "intelligence"."metric_definitions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "intelligence"."metric_snapshots" ADD CONSTRAINT "metric_snapshots_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "intelligence"."metric_snapshots" ADD CONSTRAINT "metric_snapshots_market_id_markets_id_fk" FOREIGN KEY ("market_id") REFERENCES "core"."markets"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "intelligence"."metric_snapshots" ADD CONSTRAINT "metric_snapshots_metric_id_metric_definitions_id_fk" FOREIGN KEY ("metric_id") REFERENCES "intelligence"."metric_definitions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "dashboard_widgets_dashboard_code_uq" ON "intelligence"."dashboard_widgets" USING btree ("dashboard_id","code");--> statement-breakpoint
CREATE INDEX "dashboard_widgets_dashboard_idx" ON "intelligence"."dashboard_widgets" USING btree ("dashboard_id");--> statement-breakpoint
CREATE INDEX "dashboard_widgets_metric_idx" ON "intelligence"."dashboard_widgets" USING btree ("metric_id");--> statement-breakpoint
CREATE UNIQUE INDEX "dashboards_code_uq" ON "intelligence"."dashboards" USING btree ("code");--> statement-breakpoint
CREATE INDEX "dashboards_merchant_idx" ON "intelligence"."dashboards" USING btree ("merchant_id");--> statement-breakpoint
CREATE INDEX "dashboards_market_idx" ON "intelligence"."dashboards" USING btree ("market_id");--> statement-breakpoint
CREATE INDEX "dashboards_status_idx" ON "intelligence"."dashboards" USING btree ("status");--> statement-breakpoint
CREATE INDEX "market_benchmarks_metric_idx" ON "intelligence"."market_benchmarks" USING btree ("metric_id");--> statement-breakpoint
CREATE INDEX "market_benchmarks_market_idx" ON "intelligence"."market_benchmarks" USING btree ("market_id");--> statement-breakpoint
CREATE INDEX "market_benchmarks_period_idx" ON "intelligence"."market_benchmarks" USING btree ("period_date");--> statement-breakpoint
CREATE INDEX "market_insights_market_idx" ON "intelligence"."market_insights" USING btree ("market_id");--> statement-breakpoint
CREATE INDEX "market_insights_merchant_idx" ON "intelligence"."market_insights" USING btree ("merchant_id");--> statement-breakpoint
CREATE INDEX "market_insights_type_idx" ON "intelligence"."market_insights" USING btree ("type");--> statement-breakpoint
CREATE INDEX "market_insights_status_idx" ON "intelligence"."market_insights" USING btree ("status");--> statement-breakpoint
CREATE INDEX "market_insights_severity_idx" ON "intelligence"."market_insights" USING btree ("severity");--> statement-breakpoint
CREATE UNIQUE INDEX "market_reports_number_uq" ON "intelligence"."market_reports" USING btree ("report_number");--> statement-breakpoint
CREATE INDEX "market_reports_market_idx" ON "intelligence"."market_reports" USING btree ("market_id");--> statement-breakpoint
CREATE INDEX "market_reports_status_idx" ON "intelligence"."market_reports" USING btree ("status");--> statement-breakpoint
CREATE INDEX "market_reports_type_idx" ON "intelligence"."market_reports" USING btree ("report_type");--> statement-breakpoint
CREATE UNIQUE INDEX "metric_definitions_key_uq" ON "intelligence"."metric_definitions" USING btree ("key");--> statement-breakpoint
CREATE INDEX "metric_definitions_category_idx" ON "intelligence"."metric_definitions" USING btree ("category");--> statement-breakpoint
CREATE INDEX "metric_predictions_metric_idx" ON "intelligence"."metric_predictions" USING btree ("metric_id");--> statement-breakpoint
CREATE INDEX "metric_predictions_market_idx" ON "intelligence"."metric_predictions" USING btree ("market_id");--> statement-breakpoint
CREATE INDEX "metric_predictions_horizon_idx" ON "intelligence"."metric_predictions" USING btree ("horizon_date");--> statement-breakpoint
CREATE INDEX "metric_predictions_status_idx" ON "intelligence"."metric_predictions" USING btree ("status");--> statement-breakpoint
CREATE INDEX "metric_snapshots_metric_idx" ON "intelligence"."metric_snapshots" USING btree ("metric_id");--> statement-breakpoint
CREATE INDEX "metric_snapshots_market_idx" ON "intelligence"."metric_snapshots" USING btree ("market_id");--> statement-breakpoint
CREATE INDEX "metric_snapshots_merchant_idx" ON "intelligence"."metric_snapshots" USING btree ("merchant_id");--> statement-breakpoint
CREATE INDEX "metric_snapshots_period_idx" ON "intelligence"."metric_snapshots" USING btree ("period_date");