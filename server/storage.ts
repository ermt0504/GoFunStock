import { 
  type User, 
  type InsertUser, 
  type Client, 
  type InsertClient,
  type Product,
  type InsertProduct,
  type Order,
  type InsertOrder,
  type OrderItem,
  type InsertOrderItem,
  type Delivery,
  type InsertDelivery,
  type Driver,
  type InsertDriver,
  type OrderWithItems,
  type DeliveryWithDetails,
  type DashboardStats,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getUsers(): Promise<User[]>;
  updateUser(id: string, data: Partial<User>): Promise<User | undefined>;
  deleteUser(id: string): Promise<boolean>;

  getClients(): Promise<Client[]>;
  getClient(id: string): Promise<Client | undefined>;
  getClientByToken(token: string): Promise<Client | undefined>;
  createClient(client: InsertClient): Promise<Client>;
  updateClient(id: string, data: Partial<Client>): Promise<Client | undefined>;
  deleteClient(id: string): Promise<boolean>;

  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, data: Partial<Product>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  getLowStockProducts(): Promise<Product[]>;

  getOrders(): Promise<OrderWithItems[]>;
  getOrder(id: string): Promise<OrderWithItems | undefined>;
  getOrdersByClient(clientId: string): Promise<OrderWithItems[]>;
  createOrder(order: InsertOrder, items: InsertOrderItem[]): Promise<Order>;
  updateOrder(id: string, data: Partial<Order>): Promise<Order | undefined>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;

  getDeliveries(): Promise<DeliveryWithDetails[]>;
  getDelivery(id: string): Promise<DeliveryWithDetails | undefined>;
  getDeliveryByToken(token: string): Promise<DeliveryWithDetails | undefined>;
  getDeliveriesByDriver(driverId: string): Promise<DeliveryWithDetails[]>;
  createDelivery(delivery: InsertDelivery): Promise<Delivery>;
  updateDelivery(id: string, data: Partial<Delivery>): Promise<Delivery | undefined>;
  completeDelivery(id: string, signature: string): Promise<Delivery | undefined>;

  getDrivers(): Promise<Driver[]>;
  getDriver(id: string): Promise<Driver | undefined>;
  getDriverByToken(token: string): Promise<Driver | undefined>;
  createDriver(driver: InsertDriver): Promise<Driver>;
  updateDriver(id: string, data: Partial<Driver>): Promise<Driver | undefined>;

  getDashboardStats(): Promise<DashboardStats>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private clients: Map<string, Client>;
  private products: Map<string, Product>;
  private orders: Map<string, Order>;
  private orderItems: Map<string, OrderItem>;
  private deliveries: Map<string, Delivery>;
  private drivers: Map<string, Driver>;

  constructor() {
    this.users = new Map();
    this.clients = new Map();
    this.products = new Map();
    this.orders = new Map();
    this.orderItems = new Map();
    this.deliveries = new Map();
    this.drivers = new Map();

    this.seedData();
  }

  private seedData() {
    const users: User[] = [
      { id: "u1", username: "admin", password: "admin", email: "admin@goandfun.com", fullName: "Sophie Martin", role: "admin", avatar: null },
      { id: "u2", username: "commercial", password: "commercial", email: "commercial@goandfun.com", fullName: "Pierre Dubois", role: "commercial", avatar: null },
      { id: "u3", username: "warehouse", password: "warehouse", email: "warehouse@goandfun.com", fullName: "Marc Lefebvre", role: "gestionnaire_entrepot", avatar: null },
    ];
    users.forEach(u => this.users.set(u.id, u));

    const clients: Client[] = [
      { id: "c1", companyName: "Carrefour Paris", contactName: "Jean Dupont", email: "j.dupont@carrefour.fr", phone: "01 23 45 67 89", address: "45 Avenue des Champs-Elysees", city: "Paris", postalCode: "75008", validationToken: "token-c1" },
      { id: "c2", companyName: "Auchan Lyon", contactName: "Marie Martin", email: "m.martin@auchan.fr", phone: "04 56 78 90 12", address: "12 Rue de la Republique", city: "Lyon", postalCode: "69002", validationToken: "token-c2" },
      { id: "c3", companyName: "E.Leclerc Marseille", contactName: "Pierre Bernard", email: "p.bernard@leclerc.fr", phone: "04 91 23 45 67", address: "78 Boulevard Michelet", city: "Marseille", postalCode: "13008", validationToken: "token-c3" },
      { id: "c4", companyName: "Intermarche Bordeaux", contactName: "Sophie Petit", email: "s.petit@intermarche.fr", phone: "05 56 78 90 12", address: "34 Cours de l'Intendance", city: "Bordeaux", postalCode: "33000", validationToken: "token-c4" },
      { id: "c5", companyName: "Casino Toulouse", contactName: "Luc Moreau", email: "l.moreau@casino.fr", phone: "05 61 23 45 67", address: "45 Rue du Commerce", city: "Toulouse", postalCode: "31000", validationToken: "token-c5" },
    ];
    clients.forEach(c => this.clients.set(c.id, c));

    const products: Product[] = [
      { id: "p1", name: "Go&Fun Classic", sku: "GF-CLS-500", description: "Boisson energisante classique 500ml", price: "2.50", stockQuantity: 1250, minStockLevel: 100, category: "Classique", imageUrl: null },
      { id: "p2", name: "Go&Fun Zero", sku: "GF-ZRO-500", description: "Boisson energisante sans sucre 500ml", price: "2.80", stockQuantity: 890, minStockLevel: 100, category: "Sans sucre", imageUrl: null },
      { id: "p3", name: "Go&Fun Tropical", sku: "GF-TRP-500", description: "Boisson energisante saveur tropicale 500ml", price: "2.70", stockQuantity: 45, minStockLevel: 100, category: "Tropical", imageUrl: null },
      { id: "p4", name: "Go&Fun Berry", sku: "GF-BRY-500", description: "Boisson energisante fruits rouges 500ml", price: "2.70", stockQuantity: 720, minStockLevel: 100, category: "Fruits rouges", imageUrl: null },
      { id: "p5", name: "Go&Fun Pro", sku: "GF-PRO-500", description: "Boisson energisante haute performance 500ml", price: "3.50", stockQuantity: 32, minStockLevel: 50, category: "Performance", imageUrl: null },
      { id: "p6", name: "Go&Fun Night", sku: "GF-NGT-250", description: "Boisson relaxation 250ml", price: "3.20", stockQuantity: 560, minStockLevel: 80, category: "Relaxation", imageUrl: null },
    ];
    products.forEach(p => this.products.set(p.id, p));

    const drivers: Driver[] = [
      { id: "d1", fullName: "Antoine Mercier", phone: "06 12 34 56 78", vehiclePlate: "AB-123-CD", isActive: true },
      { id: "d2", fullName: "Lucas Bernard", phone: "06 98 76 54 32", vehiclePlate: "EF-456-GH", isActive: true },
      { id: "d3", fullName: "Thomas Petit", phone: "06 11 22 33 44", vehiclePlate: "IJ-789-KL", isActive: true },
    ];
    drivers.forEach(d => this.drivers.set(d.id, d));

    const now = new Date();
    const orders: Order[] = [
      { id: "CMD-001", clientId: "c1", commercialId: "u2", status: "pending", totalAmount: "2450.00", notes: "Livraison matin", deliveryAddress: "45 Avenue des Champs-Elysees, 75008 Paris", deliveryDate: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000), createdAt: now },
      { id: "CMD-002", clientId: "c2", commercialId: "u2", status: "validated", totalAmount: "1890.00", notes: null, deliveryAddress: "12 Rue de la Republique, 69002 Lyon", deliveryDate: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000), createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000) },
      { id: "CMD-003", clientId: "c3", commercialId: "u2", status: "preparing", totalAmount: "3200.00", notes: "Urgent", deliveryAddress: "78 Boulevard Michelet, 13008 Marseille", deliveryDate: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000), createdAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000) },
      { id: "CMD-004", clientId: "c4", commercialId: "u2", status: "ready", totalAmount: "1560.00", notes: null, deliveryAddress: "34 Cours de l'Intendance, 33000 Bordeaux", deliveryDate: new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000), createdAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000) },
      { id: "CMD-005", clientId: "c5", commercialId: "u2", status: "delivering", totalAmount: "2100.00", notes: null, deliveryAddress: "45 Rue du Commerce, 31000 Toulouse", deliveryDate: now, createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000) },
    ];
    orders.forEach(o => this.orders.set(o.id, o));

    const orderItems: OrderItem[] = [
      { id: "oi1", orderId: "CMD-001", productId: "p1", quantity: 120, unitPrice: "2.50" },
      { id: "oi2", orderId: "CMD-001", productId: "p2", quantity: 80, unitPrice: "2.80" },
      { id: "oi3", orderId: "CMD-001", productId: "p3", quantity: 60, unitPrice: "2.70" },
      { id: "oi4", orderId: "CMD-002", productId: "p1", quantity: 100, unitPrice: "2.50" },
      { id: "oi5", orderId: "CMD-002", productId: "p4", quantity: 50, unitPrice: "2.70" },
    ];
    orderItems.forEach(oi => this.orderItems.set(oi.id, oi));

    const deliveries: Delivery[] = [
      { id: "LIV-001", orderId: "CMD-005", driverId: "d1", status: "in_progress", missionToken: "mission-d1-001", startedAt: now, completedAt: null, signature: null, notes: null },
      { id: "LIV-002", orderId: "CMD-004", driverId: "d2", status: "assigned", missionToken: "mission-d2-001", startedAt: null, completedAt: null, signature: null, notes: null },
    ];
    deliveries.forEach(d => this.deliveries.set(d.id, d));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  async updateUser(id: string, data: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    const updated = { ...user, ...data };
    this.users.set(id, updated);
    return updated;
  }

  async deleteUser(id: string): Promise<boolean> {
    return this.users.delete(id);
  }

  async getClients(): Promise<Client[]> {
    return Array.from(this.clients.values());
  }

  async getClient(id: string): Promise<Client | undefined> {
    return this.clients.get(id);
  }

  async getClientByToken(token: string): Promise<Client | undefined> {
    return Array.from(this.clients.values()).find(c => c.validationToken === token);
  }

  async createClient(insertClient: InsertClient): Promise<Client> {
    const id = randomUUID();
    const client: Client = { ...insertClient, id };
    this.clients.set(id, client);
    return client;
  }

  async updateClient(id: string, data: Partial<Client>): Promise<Client | undefined> {
    const client = this.clients.get(id);
    if (!client) return undefined;
    const updated = { ...client, ...data };
    this.clients.set(id, updated);
    return updated;
  }

  async deleteClient(id: string): Promise<boolean> {
    return this.clients.delete(id);
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { ...insertProduct, id };
    this.products.set(id, product);
    return product;
  }

  async updateProduct(id: string, data: Partial<Product>): Promise<Product | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;
    const updated = { ...product, ...data };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  async getLowStockProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.stockQuantity <= p.minStockLevel);
  }

  private getOrderWithItems(order: Order): OrderWithItems {
    const items = Array.from(this.orderItems.values())
      .filter(oi => oi.orderId === order.id)
      .map(oi => ({
        ...oi,
        product: this.products.get(oi.productId),
      }));
    const client = this.clients.get(order.clientId);
    return { ...order, items, client };
  }

  async getOrders(): Promise<OrderWithItems[]> {
    return Array.from(this.orders.values()).map(o => this.getOrderWithItems(o));
  }

  async getOrder(id: string): Promise<OrderWithItems | undefined> {
    const order = this.orders.get(id);
    if (!order) return undefined;
    return this.getOrderWithItems(order);
  }

  async getOrdersByClient(clientId: string): Promise<OrderWithItems[]> {
    return Array.from(this.orders.values())
      .filter(o => o.clientId === clientId)
      .map(o => this.getOrderWithItems(o));
  }

  async createOrder(insertOrder: InsertOrder, items: InsertOrderItem[]): Promise<Order> {
    const id = `CMD-${String(this.orders.size + 1).padStart(3, '0')}`;
    const order: Order = { ...insertOrder, id, createdAt: new Date() };
    this.orders.set(id, order);

    items.forEach(item => {
      const itemId = randomUUID();
      const orderItem: OrderItem = { ...item, id: itemId, orderId: id };
      this.orderItems.set(itemId, orderItem);
    });

    return order;
  }

  async updateOrder(id: string, data: Partial<Order>): Promise<Order | undefined> {
    const order = this.orders.get(id);
    if (!order) return undefined;
    const updated = { ...order, ...data };
    this.orders.set(id, updated);
    return updated;
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    return this.updateOrder(id, { status: status as any });
  }

  private getDeliveryWithDetails(delivery: Delivery): DeliveryWithDetails {
    const order = this.orders.get(delivery.orderId);
    const orderWithItems = order ? this.getOrderWithItems(order) : undefined;
    const driver = delivery.driverId ? this.drivers.get(delivery.driverId) : undefined;
    return { ...delivery, order: orderWithItems, driver };
  }

  async getDeliveries(): Promise<DeliveryWithDetails[]> {
    return Array.from(this.deliveries.values()).map(d => this.getDeliveryWithDetails(d));
  }

  async getDelivery(id: string): Promise<DeliveryWithDetails | undefined> {
    const delivery = this.deliveries.get(id);
    if (!delivery) return undefined;
    return this.getDeliveryWithDetails(delivery);
  }

  async getDeliveryByToken(token: string): Promise<DeliveryWithDetails | undefined> {
    const delivery = Array.from(this.deliveries.values()).find(d => d.missionToken === token);
    if (!delivery) return undefined;
    return this.getDeliveryWithDetails(delivery);
  }

  async getDeliveriesByDriver(driverId: string): Promise<DeliveryWithDetails[]> {
    return Array.from(this.deliveries.values())
      .filter(d => d.driverId === driverId)
      .map(d => this.getDeliveryWithDetails(d));
  }

  async createDelivery(insertDelivery: InsertDelivery): Promise<Delivery> {
    const id = `LIV-${String(this.deliveries.size + 1).padStart(3, '0')}`;
    const delivery: Delivery = { ...insertDelivery, id };
    this.deliveries.set(id, delivery);
    return delivery;
  }

  async updateDelivery(id: string, data: Partial<Delivery>): Promise<Delivery | undefined> {
    const delivery = this.deliveries.get(id);
    if (!delivery) return undefined;
    const updated = { ...delivery, ...data };
    this.deliveries.set(id, updated);
    return updated;
  }

  async completeDelivery(id: string, signature: string): Promise<Delivery | undefined> {
    return this.updateDelivery(id, { 
      status: "completed", 
      signature, 
      completedAt: new Date() 
    });
  }

  async getDrivers(): Promise<Driver[]> {
    return Array.from(this.drivers.values());
  }

  async getDriver(id: string): Promise<Driver | undefined> {
    return this.drivers.get(id);
  }

  async getDriverByToken(token: string): Promise<Driver | undefined> {
    const delivery = Array.from(this.deliveries.values()).find(d => d.missionToken === token);
    if (!delivery || !delivery.driverId) return undefined;
    return this.drivers.get(delivery.driverId);
  }

  async createDriver(insertDriver: InsertDriver): Promise<Driver> {
    const id = randomUUID();
    const driver: Driver = { ...insertDriver, id };
    this.drivers.set(id, driver);
    return driver;
  }

  async updateDriver(id: string, data: Partial<Driver>): Promise<Driver | undefined> {
    const driver = this.drivers.get(id);
    if (!driver) return undefined;
    const updated = { ...driver, ...data };
    this.drivers.set(id, updated);
    return updated;
  }

  async getDashboardStats(): Promise<DashboardStats> {
    const orders = Array.from(this.orders.values());
    const products = Array.from(this.products.values());
    const deliveries = Array.from(this.deliveries.values());

    return {
      totalOrders: orders.length,
      pendingOrders: orders.filter(o => o.status === "pending").length,
      totalRevenue: orders.reduce((sum, o) => sum + parseFloat(o.totalAmount), 0),
      lowStockProducts: products.filter(p => p.stockQuantity <= p.minStockLevel).length,
      activeDeliveries: deliveries.filter(d => d.status === "in_progress" || d.status === "assigned").length,
    };
  }
}

export const storage = new MemStorage();
