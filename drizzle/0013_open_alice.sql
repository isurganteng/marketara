CREATE SCHEMA "wholesale";
--> statement-breakpoint
CREATE TYPE "wholesale"."price_list_status" AS ENUM('draft', 'active', 'expired', 'inactive');--> statement-breakpoint
CREATE TYPE "wholesale"."supplier_contact_role" AS ENUM('primary', 'sales', 'finance', 'operations', 'support', 'other');--> statement-breakpoint
CREATE TYPE "wholesale"."supplier_document_status" AS ENUM('valid', 'expiring', 'expired', 'revoked');--> statement-breakpoint
CREATE TYPE "wholesale"."supplier_document_type" AS ENUM('legality', 'tax', 'certification', 'insurance', 'contract', 'other');--> statement-breakpoint
CREATE TYPE "wholesale"."supplier_product_status" AS ENUM('active', 'inactive', 'discontinued');--> statement-breakpoint
CREATE TYPE "wholesale"."wholesale_customer_status" AS ENUM('active', 'inactive', 'suspended');--> statement-breakpoint
CREATE TYPE "wholesale"."wholesale_order_status" AS ENUM('draft', 'submitted', 'confirmed', 'processing', 'shipped', 'completed', 'cancelled');--> statement-breakpoint
CREATE TYPE "wholesale"."wholesale_payment_status" AS ENUM('unpaid', 'partial', 'paid', 'refunded');--> statement-breakpoint
CREATE TYPE "wholesale"."wholesale_tier_status" AS ENUM('active', 'inactive');--> statement-breakpoint
CREATE TABLE "wholesale"."supplier_contacts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"supplier_id" uuid NOT NULL,
	"name" varchar(255) NOT NULL,
	"role" "wholesale"."supplier_contact_role" DEFAULT 'other' NOT NULL,
	"position" varchar(120),
	"email" varchar(255),
	"phone" varchar(32),
	"is_primary" boolean DEFAULT false NOT NULL,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "wholesale"."supplier_documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"supplier_id" uuid NOT NULL,
	"document_type" "wholesale"."supplier_document_type" DEFAULT 'legality' NOT NULL,
	"document_number" varchar(128),
	"title" varchar(255) NOT NULL,
	"issued_at" date,
	"expires_at" date,
	"file_url" varchar(512),
	"status" "wholesale"."supplier_document_status" DEFAULT 'valid' NOT NULL,
	"notes" text,
	"uploaded_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "wholesale"."supplier_price_list_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"price_list_id" uuid NOT NULL,
	"supplier_product_id" uuid NOT NULL,
	"min_quantity" numeric(16, 3) DEFAULT '1' NOT NULL,
	"unit_price" numeric(16, 2) NOT NULL,
	"discount_percent" numeric(5, 2) DEFAULT '0' NOT NULL,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "wholesale"."supplier_price_lists" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"supplier_id" uuid NOT NULL,
	"code" varchar(64) NOT NULL,
	"name" varchar(255) NOT NULL,
	"currency" varchar(3) DEFAULT 'IDR' NOT NULL,
	"valid_from" date,
	"valid_to" date,
	"status" "wholesale"."price_list_status" DEFAULT 'draft' NOT NULL,
	"notes" text,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "wholesale"."supplier_products" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"supplier_id" uuid NOT NULL,
	"product_id" uuid,
	"sku_id" uuid,
	"code" varchar(64) NOT NULL,
	"name" varchar(255) NOT NULL,
	"category" varchar(120),
	"unit" varchar(32) DEFAULT 'pcs' NOT NULL,
	"base_price" numeric(16, 2) DEFAULT '0' NOT NULL,
	"currency" varchar(3) DEFAULT 'IDR' NOT NULL,
	"min_order_quantity" numeric(16, 3) DEFAULT '1' NOT NULL,
	"lead_time_days" integer,
	"status" "wholesale"."supplier_product_status" DEFAULT 'active' NOT NULL,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "wholesale"."wholesale_customers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"tier_id" uuid,
	"code" varchar(64) NOT NULL,
	"name" varchar(255) NOT NULL,
	"business_name" varchar(255),
	"contact_name" varchar(255),
	"phone" varchar(32),
	"email" varchar(255),
	"address" text,
	"city" varchar(120),
	"province" varchar(120),
	"postal_code" varchar(20),
	"credit_limit" numeric(16, 2) DEFAULT '0' NOT NULL,
	"payment_term_days" integer DEFAULT 0 NOT NULL,
	"status" "wholesale"."wholesale_customer_status" DEFAULT 'active' NOT NULL,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "wholesale"."wholesale_order_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"order_id" uuid NOT NULL,
	"supplier_product_id" uuid,
	"product_id" uuid,
	"sku_id" uuid,
	"description" varchar(500) NOT NULL,
	"quantity" numeric(16, 3) NOT NULL,
	"unit_price" numeric(16, 2) NOT NULL,
	"discount_percent" numeric(5, 2) DEFAULT '0' NOT NULL,
	"line_total" numeric(16, 2) NOT NULL,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "wholesale"."wholesale_orders" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"customer_id" uuid NOT NULL,
	"order_number" varchar(32) NOT NULL,
	"status" "wholesale"."wholesale_order_status" DEFAULT 'draft' NOT NULL,
	"payment_status" "wholesale"."wholesale_payment_status" DEFAULT 'unpaid' NOT NULL,
	"currency" varchar(3) DEFAULT 'IDR' NOT NULL,
	"subtotal" numeric(16, 2) DEFAULT '0' NOT NULL,
	"discount_total" numeric(16, 2) DEFAULT '0' NOT NULL,
	"tax_total" numeric(16, 2) DEFAULT '0' NOT NULL,
	"shipping_total" numeric(16, 2) DEFAULT '0' NOT NULL,
	"grand_total" numeric(16, 2) DEFAULT '0' NOT NULL,
	"ordered_at" timestamp with time zone DEFAULT now() NOT NULL,
	"expected_at" timestamp with time zone,
	"confirmed_at" timestamp with time zone,
	"shipped_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"cancelled_at" timestamp with time zone,
	"notes" text,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "wholesale"."wholesale_tiers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"code" varchar(64) NOT NULL,
	"name" varchar(255) NOT NULL,
	"min_order_value" numeric(16, 2) DEFAULT '0' NOT NULL,
	"discount_percent" numeric(5, 2) DEFAULT '0' NOT NULL,
	"status" "wholesale"."wholesale_tier_status" DEFAULT 'active' NOT NULL,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "wholesale"."supplier_contacts" ADD CONSTRAINT "supplier_contacts_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wholesale"."supplier_contacts" ADD CONSTRAINT "supplier_contacts_supplier_id_suppliers_id_fk" FOREIGN KEY ("supplier_id") REFERENCES "supply_chain"."suppliers"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wholesale"."supplier_documents" ADD CONSTRAINT "supplier_documents_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wholesale"."supplier_documents" ADD CONSTRAINT "supplier_documents_supplier_id_suppliers_id_fk" FOREIGN KEY ("supplier_id") REFERENCES "supply_chain"."suppliers"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wholesale"."supplier_documents" ADD CONSTRAINT "supplier_documents_uploaded_by_users_id_fk" FOREIGN KEY ("uploaded_by") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wholesale"."supplier_price_list_items" ADD CONSTRAINT "supplier_price_list_items_price_list_id_supplier_price_lists_id_fk" FOREIGN KEY ("price_list_id") REFERENCES "wholesale"."supplier_price_lists"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wholesale"."supplier_price_list_items" ADD CONSTRAINT "supplier_price_list_items_supplier_product_id_supplier_products_id_fk" FOREIGN KEY ("supplier_product_id") REFERENCES "wholesale"."supplier_products"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wholesale"."supplier_price_lists" ADD CONSTRAINT "supplier_price_lists_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wholesale"."supplier_price_lists" ADD CONSTRAINT "supplier_price_lists_supplier_id_suppliers_id_fk" FOREIGN KEY ("supplier_id") REFERENCES "supply_chain"."suppliers"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wholesale"."supplier_price_lists" ADD CONSTRAINT "supplier_price_lists_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wholesale"."supplier_products" ADD CONSTRAINT "supplier_products_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wholesale"."supplier_products" ADD CONSTRAINT "supplier_products_supplier_id_suppliers_id_fk" FOREIGN KEY ("supplier_id") REFERENCES "supply_chain"."suppliers"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wholesale"."supplier_products" ADD CONSTRAINT "supplier_products_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "catalog"."products"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wholesale"."supplier_products" ADD CONSTRAINT "supplier_products_sku_id_product_skus_id_fk" FOREIGN KEY ("sku_id") REFERENCES "catalog"."product_skus"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wholesale"."wholesale_customers" ADD CONSTRAINT "wholesale_customers_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wholesale"."wholesale_customers" ADD CONSTRAINT "wholesale_customers_tier_id_wholesale_tiers_id_fk" FOREIGN KEY ("tier_id") REFERENCES "wholesale"."wholesale_tiers"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wholesale"."wholesale_order_items" ADD CONSTRAINT "wholesale_order_items_order_id_wholesale_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "wholesale"."wholesale_orders"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wholesale"."wholesale_order_items" ADD CONSTRAINT "wholesale_order_items_supplier_product_id_supplier_products_id_fk" FOREIGN KEY ("supplier_product_id") REFERENCES "wholesale"."supplier_products"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wholesale"."wholesale_order_items" ADD CONSTRAINT "wholesale_order_items_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "catalog"."products"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wholesale"."wholesale_order_items" ADD CONSTRAINT "wholesale_order_items_sku_id_product_skus_id_fk" FOREIGN KEY ("sku_id") REFERENCES "catalog"."product_skus"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wholesale"."wholesale_orders" ADD CONSTRAINT "wholesale_orders_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wholesale"."wholesale_orders" ADD CONSTRAINT "wholesale_orders_customer_id_wholesale_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "wholesale"."wholesale_customers"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wholesale"."wholesale_orders" ADD CONSTRAINT "wholesale_orders_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wholesale"."wholesale_tiers" ADD CONSTRAINT "wholesale_tiers_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "supplier_contacts_supplier_idx" ON "wholesale"."supplier_contacts" USING btree ("supplier_id");--> statement-breakpoint
CREATE INDEX "supplier_contacts_merchant_idx" ON "wholesale"."supplier_contacts" USING btree ("merchant_id");--> statement-breakpoint
CREATE INDEX "supplier_contacts_email_idx" ON "wholesale"."supplier_contacts" USING btree ("email");--> statement-breakpoint
CREATE INDEX "supplier_documents_supplier_idx" ON "wholesale"."supplier_documents" USING btree ("supplier_id");--> statement-breakpoint
CREATE INDEX "supplier_documents_type_idx" ON "wholesale"."supplier_documents" USING btree ("document_type");--> statement-breakpoint
CREATE INDEX "supplier_documents_status_idx" ON "wholesale"."supplier_documents" USING btree ("status");--> statement-breakpoint
CREATE INDEX "supplier_documents_expiry_idx" ON "wholesale"."supplier_documents" USING btree ("expires_at");--> statement-breakpoint
CREATE UNIQUE INDEX "supplier_price_list_items_uq" ON "wholesale"."supplier_price_list_items" USING btree ("price_list_id","supplier_product_id","min_quantity");--> statement-breakpoint
CREATE INDEX "supplier_price_list_items_product_idx" ON "wholesale"."supplier_price_list_items" USING btree ("supplier_product_id");--> statement-breakpoint
CREATE UNIQUE INDEX "supplier_price_lists_supplier_code_uq" ON "wholesale"."supplier_price_lists" USING btree ("supplier_id","code");--> statement-breakpoint
CREATE INDEX "supplier_price_lists_merchant_idx" ON "wholesale"."supplier_price_lists" USING btree ("merchant_id");--> statement-breakpoint
CREATE INDEX "supplier_price_lists_status_idx" ON "wholesale"."supplier_price_lists" USING btree ("status");--> statement-breakpoint
CREATE UNIQUE INDEX "supplier_products_supplier_code_uq" ON "wholesale"."supplier_products" USING btree ("supplier_id","code");--> statement-breakpoint
CREATE INDEX "supplier_products_merchant_idx" ON "wholesale"."supplier_products" USING btree ("merchant_id");--> statement-breakpoint
CREATE INDEX "supplier_products_product_idx" ON "wholesale"."supplier_products" USING btree ("product_id");--> statement-breakpoint
CREATE INDEX "supplier_products_status_idx" ON "wholesale"."supplier_products" USING btree ("status");--> statement-breakpoint
CREATE UNIQUE INDEX "wholesale_customers_merchant_code_uq" ON "wholesale"."wholesale_customers" USING btree ("merchant_id","code");--> statement-breakpoint
CREATE INDEX "wholesale_customers_tier_idx" ON "wholesale"."wholesale_customers" USING btree ("tier_id");--> statement-breakpoint
CREATE INDEX "wholesale_customers_status_idx" ON "wholesale"."wholesale_customers" USING btree ("status");--> statement-breakpoint
CREATE INDEX "wholesale_customers_email_idx" ON "wholesale"."wholesale_customers" USING btree ("email");--> statement-breakpoint
CREATE INDEX "wholesale_order_items_order_idx" ON "wholesale"."wholesale_order_items" USING btree ("order_id");--> statement-breakpoint
CREATE INDEX "wholesale_order_items_product_idx" ON "wholesale"."wholesale_order_items" USING btree ("supplier_product_id");--> statement-breakpoint
CREATE UNIQUE INDEX "wholesale_orders_number_uq" ON "wholesale"."wholesale_orders" USING btree ("order_number");--> statement-breakpoint
CREATE INDEX "wholesale_orders_merchant_idx" ON "wholesale"."wholesale_orders" USING btree ("merchant_id");--> statement-breakpoint
CREATE INDEX "wholesale_orders_customer_idx" ON "wholesale"."wholesale_orders" USING btree ("customer_id");--> statement-breakpoint
CREATE INDEX "wholesale_orders_status_idx" ON "wholesale"."wholesale_orders" USING btree ("status");--> statement-breakpoint
CREATE INDEX "wholesale_orders_payment_idx" ON "wholesale"."wholesale_orders" USING btree ("payment_status");--> statement-breakpoint
CREATE UNIQUE INDEX "wholesale_tiers_merchant_code_uq" ON "wholesale"."wholesale_tiers" USING btree ("merchant_id","code");--> statement-breakpoint
CREATE INDEX "wholesale_tiers_status_idx" ON "wholesale"."wholesale_tiers" USING btree ("status");