import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, decimal, uuid, numeric } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const UserRole = {
  ADMIN: 'admin',
  COMMERCIAL: 'commercial',
  WAREHOUSE_MANAGER: 'gestionnaire_entrepot',
} as const;

export type UserRoleType = typeof UserRole[keyof typeof UserRole];

export const OrderStatus = {
  PENDING: 'pending',
  VALIDATED: 'validated',
  PREPARING: 'preparing',
  READY: 'ready',
  DELIVERING: 'delivering',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
} as const;

export type OrderStatusType = typeof OrderStatus[keyof typeof OrderStatus];

export const DeliveryStatus = {
  ASSIGNED: 'assigned',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  FAILED: 'failed',
} as const;

export type DeliveryStatusType = typeof DeliveryStatus[keyof typeof DeliveryStatus];

// Supabase types (not using drizzle for these)
export interface Pays {
  id: string;
  nom: string;
  code: string;
  actif: boolean;
  created_at?: string;
}

export interface Zone {
  id: string;
  nom: string;
  pays_id: string;
  actif: boolean;
  created_at?: string;
}

export interface Entrepot {
  id: string;
  nom: string;
  pays_id: string;
  zone_id: string;
  latitude?: number;
  longitude?: number;
  surface_m2?: number;
  actif: boolean;
  created_at?: string;
}

// Insert types
export type InsertPays = Omit<Pays, 'id' | 'created_at'>;
export type InsertZone = Omit<Zone, 'id' | 'created_at'>;
export type InsertEntrepot = Omit<Entrepot, 'id' | 'created_at'>;

// Drizzle tables
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull(),
  fullName: text("full_name").notNull(),
  role: text("role").notNull().$type<UserRoleType>(),
  avatar: text("avatar"),
});

export const clients = pgTable("clients", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  companyName: text("company_name").notNull(),
  contactName: text("contact_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  address: text("address").notNull(),
  city: text("city").notNull(),
  postalCode: text("postal_code").notNull(),
  validationToken: text("validation_token"),
});

export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  sku: text("sku").notNull().unique(),
  description: text("description"),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  stockQuantity: integer("stock_quantity").notNull().default(0),
  minStockLevel: integer("min_stock_level").notNull().default(10),
  category: text("category").notNull(),
  imageUrl: text("image_url"),
});

export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clientId: varchar("client_id").notNull(),
  commercialId: varchar("commercial_id"),
  status: text("status").notNull().$type<OrderStatusType>().default('pending'),
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(),
  notes: text("notes"),
  deliveryAddress: text("delivery_address").notNull(),
  deliveryDate: timestamp("delivery_date"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const orderItems = pgTable("order_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orderId: varchar("order_id").notNull(),
  productId: varchar("product_id").notNull(),
  quantity: integer("quantity").notNull(),
  unitPrice: decimal("unit_price", { precision: 10, scale: 2 }).notNull(),
});

export const deliveries = pgTable("deliveries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  orderId: varchar("order_id").notNull(),
  driverId: varchar("driver_id"),
  status: text("status").notNull().$type<DeliveryStatusType>().default('assigned'),
  missionToken: text("mission_token"),
  startedAt: timestamp("started_at"),
  completedAt: timestamp("completed_at"),
  signature: text("signature"),
  notes: text("notes"),
});

export const drivers = pgTable("drivers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fullName: text("full_name").notNull(),
  phone: text("phone").notNull(),
  vehiclePlate: text("vehicle_plate").notNull(),
  isActive: boolean("is_active").default(true),
});

// Types from tables
export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type Client = typeof clients.$inferSelect;
export type InsertClient = typeof clients.$inferInsert;
export type Product = typeof products.$inferSelect;
export type InsertProduct = typeof products.$inferInsert;
export type Order = typeof orders.$inferSelect;
export type InsertOrder = typeof orders.$inferInsert;
export type OrderItem = typeof orderItems.$inferSelect;
export type InsertOrderItem = typeof orderItems.$inferInsert;
export type Delivery = typeof deliveries.$inferSelect;
export type InsertDelivery = typeof deliveries.$inferInsert;
export type Driver = typeof drivers.$inferSelect;
export type InsertDriver = typeof drivers.$inferInsert;

// Complex types
export interface OrderWithItems extends Order {
  items: (OrderItem & { product?: Product })[];
  client?: Client;
}

export interface DeliveryWithDetails extends Delivery {
  order?: OrderWithItems;
  driver?: Driver;
}

export interface DashboardStats {
  totalOrders: number;
  pendingOrders: number;
  totalRevenue: number;
  lowStockProducts: number;
  activeDeliveries: number;
}
