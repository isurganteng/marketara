CREATE SCHEMA "logistics";
--> statement-breakpoint
CREATE TYPE "logistics"."delivery_incident_severity" AS ENUM('low', 'medium', 'high', 'critical');--> statement-breakpoint
CREATE TYPE "logistics"."delivery_incident_status" AS ENUM('open', 'investigating', 'resolved', 'closed');--> statement-breakpoint
CREATE TYPE "logistics"."delivery_incident_type" AS ENUM('late_delivery', 'damaged', 'lost', 'failed_delivery', 'accident', 'other');--> statement-breakpoint
CREATE TYPE "logistics"."zone_status" AS ENUM('active', 'inactive');--> statement-breakpoint
CREATE TYPE "logistics"."driver_availability" AS ENUM('available', 'on_delivery', 'break', 'offline');--> statement-breakpoint
CREATE TYPE "logistics"."driver_shift_status" AS ENUM('open', 'closed');--> statement-breakpoint
CREATE TYPE "logistics"."driver_status" AS ENUM('active', 'inactive', 'suspended');--> statement-breakpoint
CREATE TYPE "logistics"."driver_type" AS ENUM('internal', 'partner', 'freelance');--> statement-breakpoint
CREATE TYPE "logistics"."provider_status" AS ENUM('active', 'inactive', 'suspended');--> statement-breakpoint
CREATE TYPE "logistics"."provider_type" AS ENUM('courier', 'freight', 'instant', 'third_party', 'internal');--> statement-breakpoint
CREATE TYPE "logistics"."shipment_priority" AS ENUM('low', 'normal', 'high', 'urgent');--> statement-breakpoint
CREATE TYPE "logistics"."shipment_status" AS ENUM('pending', 'assigned', 'picked_up', 'in_transit', 'out_for_delivery', 'delivered', 'failed', 'returned', 'cancelled');--> statement-breakpoint
CREATE TYPE "logistics"."tracking_event_type" AS ENUM('status_update', 'location_update', 'note', 'exception', 'proof_of_delivery');--> statement-breakpoint
CREATE TYPE "logistics"."vehicle_status" AS ENUM('active', 'maintenance', 'inactive');--> statement-breakpoint
CREATE TYPE "logistics"."vehicle_type" AS ENUM('motorcycle', 'car', 'van', 'truck', 'bicycle', 'other');--> statement-breakpoint
CREATE TABLE "logistics"."delivery_incidents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"shipment_id" uuid,
	"driver_id" uuid,
	"incident_number" varchar(32) NOT NULL,
	"type" "logistics"."delivery_incident_type" DEFAULT 'other' NOT NULL,
	"severity" "logistics"."delivery_incident_severity" DEFAULT 'medium' NOT NULL,
	"status" "logistics"."delivery_incident_status" DEFAULT 'open' NOT NULL,
	"title" varchar(255) NOT NULL,
	"description" text,
	"reported_at" timestamp with time zone DEFAULT now() NOT NULL,
	"resolved_at" timestamp with time zone,
	"resolution" text,
	"reported_by" uuid,
	"assigned_to" uuid,
	"metadata" jsonb,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "logistics"."delivery_shipments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"order_id" uuid,
	"provider_id" uuid,
	"zone_id" uuid,
	"driver_id" uuid,
	"vehicle_id" uuid,
	"tracking_number" varchar(64) NOT NULL,
	"status" "logistics"."shipment_status" DEFAULT 'pending' NOT NULL,
	"priority" "logistics"."shipment_priority" DEFAULT 'normal' NOT NULL,
	"recipient_name" varchar(255) NOT NULL,
	"recipient_phone" varchar(32),
	"recipient_email" varchar(255),
	"delivery_address" text NOT NULL,
	"city" varchar(120),
	"province" varchar(120),
	"postal_code" varchar(20),
	"package_count" integer DEFAULT 1 NOT NULL,
	"weight_kg" numeric(10, 2),
	"volume_m3" numeric(10, 2),
	"shipping_fee" numeric(14, 2) DEFAULT '0' NOT NULL,
	"cod_amount" numeric(14, 2) DEFAULT '0' NOT NULL,
	"scheduled_pickup_at" timestamp with time zone,
	"scheduled_delivery_at" timestamp with time zone,
	"picked_up_at" timestamp with time zone,
	"delivered_at" timestamp with time zone,
	"notes" text,
	"proof_of_delivery" jsonb,
	"metadata" jsonb,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "logistics"."delivery_tracking_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"shipment_id" uuid NOT NULL,
	"event_type" "logistics"."tracking_event_type" DEFAULT 'status_update' NOT NULL,
	"status" "logistics"."shipment_status",
	"location" varchar(255),
	"latitude" numeric(10, 7),
	"longitude" numeric(10, 7),
	"description" text,
	"occurred_at" timestamp with time zone DEFAULT now() NOT NULL,
	"recorded_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "logistics"."delivery_zones" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"provider_id" uuid,
	"code" varchar(64) NOT NULL,
	"name" varchar(255) NOT NULL,
	"city" varchar(120),
	"province" varchar(120),
	"postal_codes" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"base_fee" numeric(14, 2) DEFAULT '0' NOT NULL,
	"per_km_fee" numeric(14, 2) DEFAULT '0' NOT NULL,
	"min_eta_minutes" integer,
	"max_eta_minutes" integer,
	"cod_enabled" boolean DEFAULT false NOT NULL,
	"status" "logistics"."zone_status" DEFAULT 'active' NOT NULL,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "logistics"."driver_shifts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"driver_id" uuid NOT NULL,
	"vehicle_id" uuid,
	"shift_number" varchar(32) NOT NULL,
	"status" "logistics"."driver_shift_status" DEFAULT 'open' NOT NULL,
	"started_at" timestamp with time zone DEFAULT now() NOT NULL,
	"ended_at" timestamp with time zone,
	"start_odometer" numeric(12, 2),
	"end_odometer" numeric(12, 2),
	"total_deliveries" integer DEFAULT 0 NOT NULL,
	"total_distance_km" numeric(10, 2),
	"cash_collected" numeric(14, 2) DEFAULT '0' NOT NULL,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "logistics"."driver_vehicles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"driver_id" uuid,
	"plate_number" varchar(32) NOT NULL,
	"type" "logistics"."vehicle_type" DEFAULT 'motorcycle' NOT NULL,
	"brand" varchar(120),
	"model" varchar(120),
	"capacity_kg" numeric(10, 2),
	"capacity_volume" numeric(10, 2),
	"status" "logistics"."vehicle_status" DEFAULT 'active' NOT NULL,
	"insurance_expiry" date,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "logistics"."drivers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"user_id" uuid,
	"code" varchar(64) NOT NULL,
	"name" varchar(255) NOT NULL,
	"phone" varchar(32),
	"email" varchar(255),
	"license_number" varchar(64),
	"license_expiry" date,
	"type" "logistics"."driver_type" DEFAULT 'internal' NOT NULL,
	"status" "logistics"."driver_status" DEFAULT 'active' NOT NULL,
	"availability" "logistics"."driver_availability" DEFAULT 'offline' NOT NULL,
	"rating" numeric(3, 2) DEFAULT '0' NOT NULL,
	"total_deliveries" integer DEFAULT 0 NOT NULL,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "logistics"."logistics_providers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"merchant_id" uuid NOT NULL,
	"code" varchar(64) NOT NULL,
	"name" varchar(255) NOT NULL,
	"type" "logistics"."provider_type" DEFAULT 'third_party' NOT NULL,
	"contact_name" varchar(255),
	"contact_email" varchar(255),
	"contact_phone" varchar(32),
	"tracking_url" varchar(512),
	"coverage_area" varchar(255),
	"status" "logistics"."provider_status" DEFAULT 'active' NOT NULL,
	"notes" text,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone
);
--> statement-breakpoint
ALTER TABLE "logistics"."delivery_incidents" ADD CONSTRAINT "delivery_incidents_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."delivery_incidents" ADD CONSTRAINT "delivery_incidents_shipment_id_delivery_shipments_id_fk" FOREIGN KEY ("shipment_id") REFERENCES "logistics"."delivery_shipments"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."delivery_incidents" ADD CONSTRAINT "delivery_incidents_driver_id_drivers_id_fk" FOREIGN KEY ("driver_id") REFERENCES "logistics"."drivers"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."delivery_incidents" ADD CONSTRAINT "delivery_incidents_reported_by_users_id_fk" FOREIGN KEY ("reported_by") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."delivery_incidents" ADD CONSTRAINT "delivery_incidents_assigned_to_users_id_fk" FOREIGN KEY ("assigned_to") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."delivery_shipments" ADD CONSTRAINT "delivery_shipments_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."delivery_shipments" ADD CONSTRAINT "delivery_shipments_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "commerce"."orders"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."delivery_shipments" ADD CONSTRAINT "delivery_shipments_provider_id_logistics_providers_id_fk" FOREIGN KEY ("provider_id") REFERENCES "logistics"."logistics_providers"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."delivery_shipments" ADD CONSTRAINT "delivery_shipments_zone_id_delivery_zones_id_fk" FOREIGN KEY ("zone_id") REFERENCES "logistics"."delivery_zones"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."delivery_shipments" ADD CONSTRAINT "delivery_shipments_driver_id_drivers_id_fk" FOREIGN KEY ("driver_id") REFERENCES "logistics"."drivers"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."delivery_shipments" ADD CONSTRAINT "delivery_shipments_vehicle_id_driver_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "logistics"."driver_vehicles"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."delivery_shipments" ADD CONSTRAINT "delivery_shipments_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."delivery_tracking_events" ADD CONSTRAINT "delivery_tracking_events_shipment_id_delivery_shipments_id_fk" FOREIGN KEY ("shipment_id") REFERENCES "logistics"."delivery_shipments"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."delivery_tracking_events" ADD CONSTRAINT "delivery_tracking_events_recorded_by_users_id_fk" FOREIGN KEY ("recorded_by") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."delivery_zones" ADD CONSTRAINT "delivery_zones_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."delivery_zones" ADD CONSTRAINT "delivery_zones_provider_id_logistics_providers_id_fk" FOREIGN KEY ("provider_id") REFERENCES "logistics"."logistics_providers"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."driver_shifts" ADD CONSTRAINT "driver_shifts_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."driver_shifts" ADD CONSTRAINT "driver_shifts_driver_id_drivers_id_fk" FOREIGN KEY ("driver_id") REFERENCES "logistics"."drivers"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."driver_shifts" ADD CONSTRAINT "driver_shifts_vehicle_id_driver_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "logistics"."driver_vehicles"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."driver_vehicles" ADD CONSTRAINT "driver_vehicles_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."driver_vehicles" ADD CONSTRAINT "driver_vehicles_driver_id_drivers_id_fk" FOREIGN KEY ("driver_id") REFERENCES "logistics"."drivers"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."drivers" ADD CONSTRAINT "drivers_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."drivers" ADD CONSTRAINT "drivers_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."logistics_providers" ADD CONSTRAINT "logistics_providers_merchant_id_merchants_id_fk" FOREIGN KEY ("merchant_id") REFERENCES "core"."merchants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "logistics"."logistics_providers" ADD CONSTRAINT "logistics_providers_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "core"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "delivery_incidents_number_uq" ON "logistics"."delivery_incidents" USING btree ("incident_number");--> statement-breakpoint
CREATE INDEX "delivery_incidents_status_idx" ON "logistics"."delivery_incidents" USING btree ("status");--> statement-breakpoint
CREATE INDEX "delivery_incidents_shipment_idx" ON "logistics"."delivery_incidents" USING btree ("shipment_id");--> statement-breakpoint
CREATE INDEX "delivery_incidents_type_idx" ON "logistics"."delivery_incidents" USING btree ("type");--> statement-breakpoint
CREATE UNIQUE INDEX "delivery_shipments_tracking_uq" ON "logistics"."delivery_shipments" USING btree ("tracking_number");--> statement-breakpoint
CREATE INDEX "delivery_shipments_merchant_idx" ON "logistics"."delivery_shipments" USING btree ("merchant_id");--> statement-breakpoint
CREATE INDEX "delivery_shipments_status_idx" ON "logistics"."delivery_shipments" USING btree ("status");--> statement-breakpoint
CREATE INDEX "delivery_shipments_driver_idx" ON "logistics"."delivery_shipments" USING btree ("driver_id");--> statement-breakpoint
CREATE INDEX "delivery_shipments_order_idx" ON "logistics"."delivery_shipments" USING btree ("order_id");--> statement-breakpoint
CREATE INDEX "delivery_tracking_shipment_idx" ON "logistics"."delivery_tracking_events" USING btree ("shipment_id");--> statement-breakpoint
CREATE INDEX "delivery_tracking_occurred_idx" ON "logistics"."delivery_tracking_events" USING btree ("occurred_at");--> statement-breakpoint
CREATE UNIQUE INDEX "delivery_zones_merchant_code_uq" ON "logistics"."delivery_zones" USING btree ("merchant_id","code");--> statement-breakpoint
CREATE INDEX "delivery_zones_provider_idx" ON "logistics"."delivery_zones" USING btree ("provider_id");--> statement-breakpoint
CREATE INDEX "delivery_zones_status_idx" ON "logistics"."delivery_zones" USING btree ("status");--> statement-breakpoint
CREATE UNIQUE INDEX "driver_shifts_number_uq" ON "logistics"."driver_shifts" USING btree ("shift_number");--> statement-breakpoint
CREATE INDEX "driver_shifts_driver_idx" ON "logistics"."driver_shifts" USING btree ("driver_id");--> statement-breakpoint
CREATE INDEX "driver_shifts_status_idx" ON "logistics"."driver_shifts" USING btree ("status");--> statement-breakpoint
CREATE UNIQUE INDEX "driver_vehicles_merchant_plate_uq" ON "logistics"."driver_vehicles" USING btree ("merchant_id","plate_number");--> statement-breakpoint
CREATE INDEX "driver_vehicles_driver_idx" ON "logistics"."driver_vehicles" USING btree ("driver_id");--> statement-breakpoint
CREATE INDEX "driver_vehicles_status_idx" ON "logistics"."driver_vehicles" USING btree ("status");--> statement-breakpoint
CREATE UNIQUE INDEX "drivers_merchant_code_uq" ON "logistics"."drivers" USING btree ("merchant_id","code");--> statement-breakpoint
CREATE INDEX "drivers_status_idx" ON "logistics"."drivers" USING btree ("status");--> statement-breakpoint
CREATE INDEX "drivers_availability_idx" ON "logistics"."drivers" USING btree ("availability");--> statement-breakpoint
CREATE INDEX "drivers_user_idx" ON "logistics"."drivers" USING btree ("user_id");--> statement-breakpoint
CREATE UNIQUE INDEX "logistics_providers_merchant_code_uq" ON "logistics"."logistics_providers" USING btree ("merchant_id","code");--> statement-breakpoint
CREATE INDEX "logistics_providers_status_idx" ON "logistics"."logistics_providers" USING btree ("status");