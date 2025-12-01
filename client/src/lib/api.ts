import type { 
  User, 
  Client, 
  Product, 
  Order, 
  OrderWithItems, 
  Delivery, 
  DeliveryWithDetails,
  Driver,
  DashboardStats,
  UserRoleType 
} from "@shared/schema";

const API_BASE = "/api";

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
}

export const api = {
  auth: {
    login: (credentials: { username: string; password: string }) =>
      request<{ user: User; token: string }>("/auth/login", {
        method: "POST",
        body: JSON.stringify(credentials),
      }),
    logout: () => request<void>("/auth/logout", { method: "POST" }),
    getCurrentUser: () => request<User>("/auth/me"),
  },

  users: {
    getAll: () => request<User[]>("/users"),
    getById: (id: string) => request<User>(`/users/${id}`),
    create: (data: Partial<User>) =>
      request<User>("/users", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: Partial<User>) =>
      request<User>(`/users/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    delete: (id: string) => request<void>(`/users/${id}`, { method: "DELETE" }),
  },

  clients: {
    getAll: () => request<Client[]>("/clients"),
    getById: (id: string) => request<Client>(`/clients/${id}`),
    getByToken: (token: string) => request<Client>(`/clients/token/${token}`),
    create: (data: Partial<Client>) =>
      request<Client>("/clients", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: Partial<Client>) =>
      request<Client>(`/clients/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    delete: (id: string) => request<void>(`/clients/${id}`, { method: "DELETE" }),
  },

  products: {
    getAll: () => request<Product[]>("/products"),
    getById: (id: string) => request<Product>(`/products/${id}`),
    create: (data: Partial<Product>) =>
      request<Product>("/products", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: Partial<Product>) =>
      request<Product>(`/products/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    delete: (id: string) => request<void>(`/products/${id}`, { method: "DELETE" }),
    getLowStock: () => request<Product[]>("/products/low-stock"),
  },

  orders: {
    getAll: () => request<OrderWithItems[]>("/orders"),
    getById: (id: string) => request<OrderWithItems>(`/orders/${id}`),
    getByClient: (clientId: string) => request<OrderWithItems[]>(`/orders/client/${clientId}`),
    create: (data: Partial<Order>) =>
      request<Order>("/orders", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: Partial<Order>) =>
      request<Order>(`/orders/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    updateStatus: (id: string, status: string) =>
      request<Order>(`/orders/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }),
    validateByToken: (token: string) =>
      request<Order>(`/orders/validate/${token}`, { method: "POST" }),
  },

  deliveries: {
    getAll: () => request<DeliveryWithDetails[]>("/deliveries"),
    getById: (id: string) => request<DeliveryWithDetails>(`/deliveries/${id}`),
    getByToken: (token: string) => request<DeliveryWithDetails>(`/deliveries/token/${token}`),
    getByDriver: (driverId: string) => request<DeliveryWithDetails[]>(`/deliveries/driver/${driverId}`),
    create: (data: Partial<Delivery>) =>
      request<Delivery>("/deliveries", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: Partial<Delivery>) =>
      request<Delivery>(`/deliveries/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    complete: (id: string, signature: string) =>
      request<Delivery>(`/deliveries/${id}/complete`, { method: "POST", body: JSON.stringify({ signature }) }),
  },

  drivers: {
    getAll: () => request<Driver[]>("/drivers"),
    getById: (id: string) => request<Driver>(`/drivers/${id}`),
    getByToken: (token: string) => request<Driver>(`/drivers/token/${token}`),
    create: (data: Partial<Driver>) =>
      request<Driver>("/drivers", { method: "POST", body: JSON.stringify(data) }),
    update: (id: string, data: Partial<Driver>) =>
      request<Driver>(`/drivers/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  },

  dashboard: {
    getStats: () => request<DashboardStats>("/dashboard/stats"),
  },
};

export type AuthContextType = {
  user: User | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  hasRole: (roles: UserRoleType[]) => boolean;
};
