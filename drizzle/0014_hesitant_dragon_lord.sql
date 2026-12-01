CREATE SCHEMA "services";
--> statement-breakpoint
CREATE TYPE "services"."contract_status" AS ENUM('draft', 'active', 'completed', 'terminated');--> statement-breakpoint
CREATE TYPE "services"."listing_status" AS ENUM('draft', 'published', 'paused', 'archived');--> statement-breakpoint
CREATE TYPE "services"."pricing_type" AS ENUM('fixed', 'hourly', 'daily', 'package', 'custom');--> statement-breakpoint
CREATE TYPE "services"."provider_status" AS ENUM('pending_verification', 'active', 'inactive', 'suspended');--> statement-breakpoint
CREATE TYPE "services"."provider_type" AS ENUM('individual', 'business', 'agency', 'freelancer', 'cooperative');--> statement-breakpoint
CREATE TYPE "services"."quote_status" AS ENUM('pending', 'submitted', 'accepted', 'rejected', 'expired', 'withdrawn');--> statement-breakpoint
CREATE TYPE "services"."request_status" AS ENUM('draft', 'submitted', 'quoted', 'accepted', 'in_progress', 'completed', 'cancelled', 'disputed');--> statement-breakpoint
CREATE TYPE "services"."review_status" AS ENUM('pending', 'published', 'hidden');--> statement-breakpoint
CREATE TABLE "services"."service_categories" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"code" varchar(64) NOT NULL,
	"name" varchar(128) NOT NULL,
	"description" text,
	"icon" varchar(64),
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "services"."service_contracts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"provider_id" uuid NOT NULL,
	"request_id" uuid,
	"quote_id" uuid,
	"contract_number" varchar(32) NOT NULL,
	"title" varchar(255) NOT NULL,
	"amount" numeric(16, 2) DEFAULT '0' NOT NULL,
	"currency" varchar(3) DEFAULT 'IDR' NOT NULL,
	"start_date" date,
	"end_date" date,
	"status" "services"."contract_status" DEFAULT 'draft' NOT NULL,
	"terms" text,
	"signed_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "services"."service_listings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"provider_id" uuid NOT NULL,
	"category_id" uuid,
	"code" varchar(64) NOT NULL,
	"title" varchar(255) NOT NULL,
	"description" text,
	"pricing_type" "services"."pricing_type" DEFAULT 'fixed' NOT NULL,
	"base_price" numeric(16, 2) DEFAULT '0' NOT NULL,
	"currency" varchar(3) DEFAULT 'IDR' NOT NULL,
	"duration_days" integer,
	"status" "services"."listing_status" DEFAULT 'draft' NOT NULL,
	"is_featured" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "services"."service_packages" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"listing_id" uuid NOT NULL,
	"name" varchar(255) NOT NULL,
	"description" text,
	"price" numeric(16, 2) DEFAULT '0' NOT NULL,
	"duration_days" integer,
	"deliverables" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "services"."service_providers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"code" varchar(64) NOT NULL,
	"name" varchar(255) NOT NULL,
	"type" "services"."provider_type" DEFAULT 'business' NOT NULL,
	"description" text,
	"contact_name" varchar(255),
	"contact_email" varchar(255),
	"contact_phone" varchar(32),
	"website" varchar(512),
	"city" varchar(120),
	"province" varchar(120),
	"rating" numeric(3, 2) DEFAULT '0' NOT NULL,
	"completed_orders" integer DEFAULT 0 NOT NULL,
	"status" "services"."provider_status" DEFAULT 'pending_verification' NOT NULL,
	"verified_at" timestamp with time zone,
	"notes" text,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "services"."service_quotes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"request_id" uuid NOT NULL,
	"provider_id" uuid NOT NULL,
	"quote_number" varchar(32) NOT NULL,
	"amount" numeric(16, 2) NOT NULL,
	"currency" varchar(3) DEFAULT 'IDR' NOT NULL,
	"duration_days" integer,
	"valid_until" date,
	"status" "services"."quote_status" DEFAULT 'submitted' NOT NULL,
	"proposal" text,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "services"."service_requests" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"provider_id" uuid NOT NULL,
	"listing_id" uuid,
	"package_id" uuid,
	"request_number" varchar(32) NOT NULL,
	"title" varchar(255) NOT NULL,
	"description" text,
	"budget_min" numeric(16, 2),
	"budget_max" numeric(16, 2),
	"currency" varchar(3) DEFAULT 'IDR' NOT NULL,
	"expected_start_date" date,
	"status" "services"."request_status" DEFAULT 'draft' NOT NULL,
	"requested_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "services"."service_reviews" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"provider_id" uuid NOT NULL,
	"listing_id" uuid,
	"request_id" uuid,
	"rating" integer NOT NULL,
	"title" varchar(255),
	"comment" text,
	"status" "services"."review_status" DEFAULT 'pending' NOT NULL,
	"reviewed_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "services"."service_contracts" ADD CONSTRAINT "service_contracts_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services"."service_contracts" ADD CONSTRAINT "service_contracts_provider_id_service_providers_id_fk" FOREIGN KEY ("provider_id") REFERENCES "services"."service_providers"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services"."service_contracts" ADD CONSTRAINT "service_contracts_request_id_service_requests_id_fk" FOREIGN KEY ("request_id") REFERENCES "services"."service_requests"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services"."service_contracts" ADD CONSTRAINT "service_contracts_quote_id_service_quotes_id_fk" FOREIGN KEY ("quote_id") REFERENCES "services"."service_quotes"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services"."service_listings" ADD CONSTRAINT "service_listings_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services"."service_listings" ADD CONSTRAINT "service_listings_provider_id_service_providers_id_fk" FOREIGN KEY ("provider_id") REFERENCES "services"."service_providers"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services"."service_listings" ADD CONSTRAINT "service_listings_category_id_service_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "services"."service_categories"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services"."service_packages" ADD CONSTRAINT "service_packages_listing_id_service_listings_id_fk" FOREIGN KEY ("listing_id") REFERENCES "services"."service_listings"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services"."service_providers" ADD CONSTRAINT "service_providers_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services"."service_providers" ADD CONSTRAINT "service_providers_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services"."service_quotes" ADD CONSTRAINT "service_quotes_request_id_service_requests_id_fk" FOREIGN KEY ("request_id") REFERENCES "services"."service_requests"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services"."service_quotes" ADD CONSTRAINT "service_quotes_provider_id_service_providers_id_fk" FOREIGN KEY ("provider_id") REFERENCES "services"."service_providers"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services"."service_quotes" ADD CONSTRAINT "service_quotes_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services"."service_requests" ADD CONSTRAINT "service_requests_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services"."service_requests" ADD CONSTRAINT "service_requests_provider_id_service_providers_id_fk" FOREIGN KEY ("provider_id") REFERENCES "services"."service_providers"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services"."service_requests" ADD CONSTRAINT "service_requests_listing_id_service_listings_id_fk" FOREIGN KEY ("listing_id") REFERENCES "services"."service_listings"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services"."service_requests" ADD CONSTRAINT "service_requests_package_id_service_packages_id_fk" FOREIGN KEY ("package_id") REFERENCES "services"."service_packages"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services"."service_requests" ADD CONSTRAINT "service_requests_requested_by_users_id_fk" FOREIGN KEY ("requested_by") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services"."service_reviews" ADD CONSTRAINT "service_reviews_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services"."service_reviews" ADD CONSTRAINT "service_reviews_provider_id_service_providers_id_fk" FOREIGN KEY ("provider_id") REFERENCES "services"."service_providers"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services"."service_reviews" ADD CONSTRAINT "service_reviews_listing_id_service_listings_id_fk" FOREIGN KEY ("listing_id") REFERENCES "services"."service_listings"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services"."service_reviews" ADD CONSTRAINT "service_reviews_request_id_service_requests_id_fk" FOREIGN KEY ("request_id") REFERENCES "services"."service_requests"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "services"."service_reviews" ADD CONSTRAINT "service_reviews_reviewed_by_users_id_fk" FOREIGN KEY ("reviewed_by") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "service_categories_code_uq" ON "services"."service_categories" USING btree ("code");--> statement-breakpoint
CREATE INDEX "service_categories_active_idx" ON "services"."service_categories" USING btree ("is_active");--> statement-breakpoint
CREATE UNIQUE INDEX "service_contracts_number_uq" ON "services"."service_contracts" USING btree ("contract_number");--> statement-breakpoint
CREATE INDEX "service_contracts_merchant_idx" ON "services"."service_contracts" USING btree ("merchant_id");--> statement-breakpoint
CREATE INDEX "service_contracts_provider_idx" ON "services"."service_contracts" USING btree ("provider_id");--> statement-breakpoint
CREATE INDEX "service_contracts_status_idx" ON "services"."service_contracts" USING btree ("status");--> statement-breakpoint
CREATE UNIQUE INDEX "service_listings_merchant_code_uq" ON "services"."service_listings" USING btree ("merchant_id","code");--> statement-breakpoint
CREATE INDEX "service_listings_provider_idx" ON "services"."service_listings" USING btree ("provider_id");--> statement-breakpoint
CREATE INDEX "service_listings_category_idx" ON "services"."service_listings" USING btree ("category_id");--> statement-breakpoint
CREATE INDEX "service_listings_status_idx" ON "services"."service_listings" USING btree ("status");--> statement-breakpoint
CREATE INDEX "service_packages_listing_idx" ON "services"."service_packages" USING btree ("listing_id");--> statement-breakpoint
CREATE INDEX "service_packages_active_idx" ON "services"."service_packages" USING btree ("is_active");--> statement-breakpoint
CREATE UNIQUE INDEX "service_providers_merchant_code_uq" ON "services"."service_providers" USING btree ("merchant_id","code");--> statement-breakpoint
CREATE INDEX "service_providers_status_idx" ON "services"."service_providers" USING btree ("status");--> statement-breakpoint
CREATE INDEX "service_providers_type_idx" ON "services"."service_providers" USING btree ("type");--> statement-breakpoint
CREATE UNIQUE INDEX "service_quotes_number_uq" ON "services"."service_quotes" USING btree ("quote_number");--> statement-breakpoint
CREATE INDEX "service_quotes_request_idx" ON "services"."service_quotes" USING btree ("request_id");--> statement-breakpoint
CREATE INDEX "service_quotes_status_idx" ON "services"."service_quotes" USING btree ("status");--> statement-breakpoint
CREATE UNIQUE INDEX "service_requests_number_uq" ON "services"."service_requests" USING btree ("request_number");--> statement-breakpoint
CREATE INDEX "service_requests_merchant_idx" ON "services"."service_requests" USING btree ("merchant_id");--> statement-breakpoint
CREATE INDEX "service_requests_provider_idx" ON "services"."service_requests" USING btree ("provider_id");--> statement-breakpoint
CREATE INDEX "service_requests_status_idx" ON "services"."service_requests" USING btree ("status");--> statement-breakpoint
CREATE INDEX "service_reviews_provider_idx" ON "services"."service_reviews" USING btree ("provider_id");--> statement-breakpoint
CREATE INDEX "service_reviews_merchant_idx" ON "services"."service_reviews" USING btree ("merchant_id");--> statement-breakpoint
CREATE INDEX "service_reviews_rating_idx" ON "services"."service_reviews" USING btree ("rating");--> statement-breakpoint
CREATE INDEX "service_reviews_status_idx" ON "services"."service_reviews" USING btree ("status");