CREATE SCHEMA "cross_commerce";
--> statement-breakpoint
CREATE TYPE "cross_commerce"."affiliate_link_status" AS ENUM('active', 'inactive');--> statement-breakpoint
CREATE TYPE "cross_commerce"."affiliate_program_status" AS ENUM('draft', 'active', 'paused', 'ended');--> statement-breakpoint
CREATE TYPE "cross_commerce"."affiliate_status" AS ENUM('pending', 'active', 'suspended', 'rejected');--> statement-breakpoint
CREATE TYPE "cross_commerce"."affiliate_target_type" AS ENUM('product', 'storefront', 'bundle', 'merchant');--> statement-breakpoint
CREATE TYPE "cross_commerce"."affiliate_type" AS ENUM('individual', 'business', 'creator', 'partner');--> statement-breakpoint
CREATE TYPE "cross_commerce"."bundle_order_status" AS ENUM('pending', 'confirmed', 'processing', 'completed', 'cancelled');--> statement-breakpoint
CREATE TYPE "cross_commerce"."bundle_status" AS ENUM('draft', 'active', 'paused', 'archived');--> statement-breakpoint
CREATE TYPE "cross_commerce"."commission_type" AS ENUM('percentage', 'fixed', 'tiered');--> statement-breakpoint
CREATE TYPE "cross_commerce"."conversion_status" AS ENUM('pending', 'approved', 'rejected', 'paid');--> statement-breakpoint
CREATE TYPE "cross_commerce"."enrollment_status" AS ENUM('pending', 'approved', 'rejected', 'inactive');--> statement-breakpoint
CREATE TYPE "cross_commerce"."payout_status" AS ENUM('requested', 'processing', 'paid', 'rejected');--> statement-breakpoint
CREATE TABLE "cross_commerce"."affiliate_conversions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"link_id" uuid NOT NULL,
	"program_id" uuid NOT NULL,
	"affiliate_id" uuid NOT NULL,
	"order_id" uuid,
	"order_amount" numeric(16, 2) DEFAULT '0' NOT NULL,
	"commission_amount" numeric(16, 2) DEFAULT '0' NOT NULL,
	"currency" varchar(3) DEFAULT 'IDR' NOT NULL,
	"status" "cross_commerce"."conversion_status" DEFAULT 'pending' NOT NULL,
	"approved_at" timestamp with time zone,
	"paid_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "cross_commerce"."affiliate_enrollments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"program_id" uuid NOT NULL,
	"affiliate_id" uuid NOT NULL,
	"code" varchar(64) NOT NULL,
	"status" "cross_commerce"."enrollment_status" DEFAULT 'pending' NOT NULL,
	"approved_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "cross_commerce"."affiliate_links" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"enrollment_id" uuid NOT NULL,
	"program_id" uuid NOT NULL,
	"affiliate_id" uuid NOT NULL,
	"code" varchar(64) NOT NULL,
	"target_type" "cross_commerce"."affiliate_target_type" DEFAULT 'product' NOT NULL,
	"target_id" uuid,
	"url" varchar(1024),
	"click_count" integer DEFAULT 0 NOT NULL,
	"conversion_count" integer DEFAULT 0 NOT NULL,
	"status" "cross_commerce"."affiliate_link_status" DEFAULT 'active' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "cross_commerce"."affiliate_payouts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"affiliate_id" uuid NOT NULL,
	"payout_number" varchar(32) NOT NULL,
	"amount" numeric(16, 2) DEFAULT '0' NOT NULL,
	"currency" varchar(3) DEFAULT 'IDR' NOT NULL,
	"method" varchar(64),
	"status" "cross_commerce"."payout_status" DEFAULT 'requested' NOT NULL,
	"requested_at" timestamp with time zone DEFAULT now() NOT NULL,
	"processed_at" timestamp with time zone,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "cross_commerce"."affiliate_programs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"code" varchar(64) NOT NULL,
	"name" varchar(255) NOT NULL,
	"description" text,
	"commission_type" "cross_commerce"."commission_type" DEFAULT 'percentage' NOT NULL,
	"commission_rate" numeric(5, 2) DEFAULT '0' NOT NULL,
	"fixed_commission" numeric(16, 2) DEFAULT '0' NOT NULL,
	"cookie_days" integer DEFAULT 30 NOT NULL,
	"min_payout" numeric(16, 2) DEFAULT '0' NOT NULL,
	"status" "cross_commerce"."affiliate_program_status" DEFAULT 'draft' NOT NULL,
	"starts_at" date,
	"ends_at" date,
	"terms" text,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "cross_commerce"."affiliates" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid,
	"code" varchar(64) NOT NULL,
	"name" varchar(255) NOT NULL,
	"email" varchar(255),
	"phone" varchar(32),
	"type" "cross_commerce"."affiliate_type" DEFAULT 'individual' NOT NULL,
	"status" "cross_commerce"."affiliate_status" DEFAULT 'pending' NOT NULL,
	"payout_method" varchar(64),
	"payout_details" jsonb,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "cross_commerce"."cross_merchant_bundle_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"bundle_id" uuid NOT NULL,
	"merchant_id" uuid NOT NULL,
	"product_id" uuid,
	"sku_id" uuid,
	"name" varchar(255) NOT NULL,
	"quantity" numeric(16, 3) DEFAULT '1' NOT NULL,
	"unit_price" numeric(16, 2) DEFAULT '0' NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "cross_commerce"."cross_merchant_bundle_orders" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"bundle_id" uuid NOT NULL,
	"curator_merchant_id" uuid,
	"order_number" varchar(32) NOT NULL,
	"customer_name" varchar(255) NOT NULL,
	"customer_email" varchar(255),
	"customer_phone" varchar(32),
	"quantity" integer DEFAULT 1 NOT NULL,
	"unit_price" numeric(16, 2) DEFAULT '0' NOT NULL,
	"total" numeric(16, 2) DEFAULT '0' NOT NULL,
	"currency" varchar(3) DEFAULT 'IDR' NOT NULL,
	"status" "cross_commerce"."bundle_order_status" DEFAULT 'pending' NOT NULL,
	"shipping_address" text,
	"notes" text,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "cross_commerce"."cross_merchant_bundles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"curator_merchant_id" uuid,
	"code" varchar(64) NOT NULL,
	"name" varchar(255) NOT NULL,
	"description" text,
	"price" numeric(16, 2) DEFAULT '0' NOT NULL,
	"currency" varchar(3) DEFAULT 'IDR' NOT NULL,
	"image_url" varchar(512),
	"status" "cross_commerce"."bundle_status" DEFAULT 'draft' NOT NULL,
	"starts_at" timestamp with time zone,
	"ends_at" timestamp with time zone,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
ALTER TABLE "cross_commerce"."affiliate_conversions" ADD CONSTRAINT "affiliate_conversions_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."affiliate_conversions" ADD CONSTRAINT "affiliate_conversions_link_id_affiliate_links_id_fk" FOREIGN KEY ("link_id") REFERENCES "cross_commerce"."affiliate_links"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."affiliate_conversions" ADD CONSTRAINT "affiliate_conversions_program_id_affiliate_programs_id_fk" FOREIGN KEY ("program_id") REFERENCES "cross_commerce"."affiliate_programs"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."affiliate_conversions" ADD CONSTRAINT "affiliate_conversions_affiliate_id_affiliates_id_fk" FOREIGN KEY ("affiliate_id") REFERENCES "cross_commerce"."affiliates"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."affiliate_conversions" ADD CONSTRAINT "affiliate_conversions_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "commerce"."orders"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."affiliate_enrollments" ADD CONSTRAINT "affiliate_enrollments_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."affiliate_enrollments" ADD CONSTRAINT "affiliate_enrollments_program_id_affiliate_programs_id_fk" FOREIGN KEY ("program_id") REFERENCES "cross_commerce"."affiliate_programs"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."affiliate_enrollments" ADD CONSTRAINT "affiliate_enrollments_affiliate_id_affiliates_id_fk" FOREIGN KEY ("affiliate_id") REFERENCES "cross_commerce"."affiliates"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."affiliate_links" ADD CONSTRAINT "affiliate_links_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."affiliate_links" ADD CONSTRAINT "affiliate_links_enrollment_id_affiliate_enrollments_id_fk" FOREIGN KEY ("enrollment_id") REFERENCES "cross_commerce"."affiliate_enrollments"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."affiliate_links" ADD CONSTRAINT "affiliate_links_program_id_affiliate_programs_id_fk" FOREIGN KEY ("program_id") REFERENCES "cross_commerce"."affiliate_programs"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."affiliate_links" ADD CONSTRAINT "affiliate_links_affiliate_id_affiliates_id_fk" FOREIGN KEY ("affiliate_id") REFERENCES "cross_commerce"."affiliates"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."affiliate_payouts" ADD CONSTRAINT "affiliate_payouts_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."affiliate_payouts" ADD CONSTRAINT "affiliate_payouts_affiliate_id_affiliates_id_fk" FOREIGN KEY ("affiliate_id") REFERENCES "cross_commerce"."affiliates"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."affiliate_programs" ADD CONSTRAINT "affiliate_programs_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."affiliate_programs" ADD CONSTRAINT "affiliate_programs_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."affiliates" ADD CONSTRAINT "affiliates_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."cross_merchant_bundle_items" ADD CONSTRAINT "cross_merchant_bundle_items_bundle_id_cross_merchant_bundles_id_fk" FOREIGN KEY ("bundle_id") REFERENCES "cross_commerce"."cross_merchant_bundles"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."cross_merchant_bundle_items" ADD CONSTRAINT "cross_merchant_bundle_items_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."cross_merchant_bundle_items" ADD CONSTRAINT "cross_merchant_bundle_items_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "catalog"."products"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."cross_merchant_bundle_items" ADD CONSTRAINT "cross_merchant_bundle_items_sku_id_product_skus_id_fk" FOREIGN KEY ("sku_id") REFERENCES "catalog"."product_skus"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."cross_merchant_bundle_orders" ADD CONSTRAINT "cross_merchant_bundle_orders_bundle_id_cross_merchant_bundles_id_fk" FOREIGN KEY ("bundle_id") REFERENCES "cross_commerce"."cross_merchant_bundles"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."cross_merchant_bundle_orders" ADD CONSTRAINT "cross_merchant_bundle_orders_curator_merchant_id_merchants_id_fk" FOREIGN KEY ("curator_merchant_id") REFERENCES "core"."merchants"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."cross_merchant_bundle_orders" ADD CONSTRAINT "cross_merchant_bundle_orders_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."cross_merchant_bundles" ADD CONSTRAINT "cross_merchant_bundles_curator_merchant_id_merchants_id_fk" FOREIGN KEY ("curator_merchant_id") REFERENCES "core"."merchants"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cross_commerce"."cross_merchant_bundles" ADD CONSTRAINT "cross_merchant_bundles_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "affiliate_conversions_merchant_idx" ON "cross_commerce"."affiliate_conversions" USING btree ("merchant_id");--> statement-breakpoint
CREATE INDEX "affiliate_conversions_affiliate_idx" ON "cross_commerce"."affiliate_conversions" USING btree ("affiliate_id");--> statement-breakpoint
CREATE INDEX "affiliate_conversions_link_idx" ON "cross_commerce"."affiliate_conversions" USING btree ("link_id");--> statement-breakpoint
CREATE INDEX "affiliate_conversions_status_idx" ON "cross_commerce"."affiliate_conversions" USING btree ("status");--> statement-breakpoint
CREATE UNIQUE INDEX "affiliate_enrollments_program_affiliate_uq" ON "cross_commerce"."affiliate_enrollments" USING btree ("program_id","affiliate_id");--> statement-breakpoint
CREATE UNIQUE INDEX "affiliate_enrollments_code_uq" ON "cross_commerce"."affiliate_enrollments" USING btree ("code");--> statement-breakpoint
CREATE INDEX "affiliate_enrollments_merchant_idx" ON "cross_commerce"."affiliate_enrollments" USING btree ("merchant_id");--> statement-breakpoint
CREATE INDEX "affiliate_enrollments_status_idx" ON "cross_commerce"."affiliate_enrollments" USING btree ("status");--> statement-breakpoint
CREATE UNIQUE INDEX "affiliate_links_code_uq" ON "cross_commerce"."affiliate_links" USING btree ("code");--> statement-breakpoint
CREATE INDEX "affiliate_links_merchant_idx" ON "cross_commerce"."affiliate_links" USING btree ("merchant_id");--> statement-breakpoint
CREATE INDEX "affiliate_links_affiliate_idx" ON "cross_commerce"."affiliate_links" USING btree ("affiliate_id");--> statement-breakpoint
CREATE INDEX "affiliate_links_program_idx" ON "cross_commerce"."affiliate_links" USING btree ("program_id");--> statement-breakpoint
CREATE UNIQUE INDEX "affiliate_payouts_number_uq" ON "cross_commerce"."affiliate_payouts" USING btree ("payout_number");--> statement-breakpoint
CREATE INDEX "affiliate_payouts_merchant_idx" ON "cross_commerce"."affiliate_payouts" USING btree ("merchant_id");--> statement-breakpoint
CREATE INDEX "affiliate_payouts_affiliate_idx" ON "cross_commerce"."affiliate_payouts" USING btree ("affiliate_id");--> statement-breakpoint
CREATE INDEX "affiliate_payouts_status_idx" ON "cross_commerce"."affiliate_payouts" USING btree ("status");--> statement-breakpoint
CREATE UNIQUE INDEX "affiliate_programs_merchant_code_uq" ON "cross_commerce"."affiliate_programs" USING btree ("merchant_id","code");--> statement-breakpoint
CREATE INDEX "affiliate_programs_status_idx" ON "cross_commerce"."affiliate_programs" USING btree ("status");--> statement-breakpoint
CREATE UNIQUE INDEX "affiliates_code_uq" ON "cross_commerce"."affiliates" USING btree ("code");--> statement-breakpoint
CREATE INDEX "affiliates_email_idx" ON "cross_commerce"."affiliates" USING btree ("email");--> statement-breakpoint
CREATE INDEX "affiliates_status_idx" ON "cross_commerce"."affiliates" USING btree ("status");--> statement-breakpoint
CREATE INDEX "affiliates_user_idx" ON "cross_commerce"."affiliates" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "cross_bundle_items_bundle_idx" ON "cross_commerce"."cross_merchant_bundle_items" USING btree ("bundle_id");--> statement-breakpoint
CREATE INDEX "cross_bundle_items_merchant_idx" ON "cross_commerce"."cross_merchant_bundle_items" USING btree ("merchant_id");--> statement-breakpoint
CREATE UNIQUE INDEX "cross_bundle_orders_number_uq" ON "cross_commerce"."cross_merchant_bundle_orders" USING btree ("order_number");--> statement-breakpoint
CREATE INDEX "cross_bundle_orders_bundle_idx" ON "cross_commerce"."cross_merchant_bundle_orders" USING btree ("bundle_id");--> statement-breakpoint
CREATE INDEX "cross_bundle_orders_status_idx" ON "cross_commerce"."cross_merchant_bundle_orders" USING btree ("status");--> statement-breakpoint
CREATE UNIQUE INDEX "cross_merchant_bundles_code_uq" ON "cross_commerce"."cross_merchant_bundles" USING btree ("code");--> statement-breakpoint
CREATE INDEX "cross_merchant_bundles_curator_idx" ON "cross_commerce"."cross_merchant_bundles" USING btree ("curator_merchant_id");--> statement-breakpoint
CREATE INDEX "cross_merchant_bundles_status_idx" ON "cross_commerce"."cross_merchant_bundles" USING btree ("status");