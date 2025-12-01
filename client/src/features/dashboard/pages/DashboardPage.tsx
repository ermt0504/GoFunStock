import { useAuth } from "@/lib/auth-context";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import type { DashboardStats, OrderWithItems } from "@shared/schema";
import {
  ShoppingCart,
  Package,
  Truck,
  TrendingUp,
  AlertTriangle,
  Clock,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const getStatusBadge = (status: string) => {
  switch (status) {
    case "pending":
      return <span className="badge badge-warning badge-sm gap-1"><Clock className="w-3 h-3" />En attente</span>;
    case "validated":
      return <span className="badge badge-info badge-sm gap-1"><CheckCircle2 className="w-3 h-3" />Validee</span>;
    case "preparing":
      return <span className="badge badge-secondary badge-sm gap-1"><Package className="w-3 h-3" />Preparation</span>;
    case "ready":
      return <span className="badge badge-accent badge-sm gap-1"><CheckCircle2 className="w-3 h-3" />Prete</span>;
    case "delivering":
      return <span className="badge badge-primary badge-sm gap-1"><Truck className="w-3 h-3" />En cours</span>;
    case "delivered":
      return <span className="badge badge-success badge-sm gap-1"><CheckCircle2 className="w-3 h-3" />Livree</span>;
    default:
      return <span className="badge badge-ghost badge-sm">{status}</span>;
  }
};

export function DashboardPage() {
  const { user } = useAuth();

  const { data: stats, isLoading: statsLoading } = useQuery<DashboardStats>({
    queryKey: ["/api/dashboard/stats"],
  });

  const { data: orders, isLoading: ordersLoading } = useQuery<OrderWithItems[]>({
    queryKey: ["/api/orders"],
  });

  const getRoleGreeting = () => {
    switch (user?.role) {
      case "admin":
        return "Vue d'ensemble de l'activite";
      case "commercial":
        return "Vos performances commerciales";
      case "gestionnaire_entrepot":
        return "Etat de l'entrepot";
      default:
        return "Bienvenue sur Go&Fun";
    }
  };

  const recentOrders = orders?.slice(0, 4) || [];

  return (
    <div className="space-y-6" data-testid="dashboard-page">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-base-content">
            Tableau de bord
          </h1>
          <p className="text-base-content/60 mt-1">{getRoleGreeting()}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-base-content/60">Derniere mise a jour:</span>
          <span className="badge badge-ghost">Maintenant</span>
        </div>
      </div>

      {statsLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="card bg-base-100 border border-base-300 shadow-sm">
              <div className="card-body p-5">
                <div className="animate-pulse">
                  <div className="h-4 bg-base-300 rounded w-24 mb-2"></div>
                  <div className="h-8 bg-base-300 rounded w-16"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="card bg-base-100 border border-base-300 shadow-sm">
            <div className="card-body p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-base-content/60 font-medium">Commandes totales</p>
                  <p className="text-2xl font-bold text-base-content mt-1">{stats?.totalOrders || 0}</p>
                </div>
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-2">
                <ArrowUpRight className="w-4 h-4 text-success" />
                <span className="text-sm font-medium text-success">12.5%</span>
                <span className="text-xs text-base-content/50">vs mois dernier</span>
              </div>
            </div>
          </div>

          <div className="card bg-base-100 border border-base-300 shadow-sm">
            <div className="card-body p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-base-content/60 font-medium">En attente</p>
                  <p className="text-2xl font-bold text-base-content mt-1">{stats?.pendingOrders || 0}</p>
                </div>
                <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-warning" />
                </div>
              </div>
              <div className="mt-2">
                <span className="text-xs text-base-content/50">Commandes a traiter</span>
              </div>
            </div>
          </div>

          <div className="card bg-base-100 border border-base-300 shadow-sm">
            <div className="card-body p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-base-content/60 font-medium">Livraisons actives</p>
                  <p className="text-2xl font-bold text-base-content mt-1">{stats?.activeDeliveries || 0}</p>
                </div>
                <div className="w-10 h-10 bg-info/10 rounded-lg flex items-center justify-center">
                  <Truck className="w-5 h-5 text-info" />
                </div>
              </div>
              <div className="mt-2">
                <span className="text-xs text-base-content/50">En cours de livraison</span>
              </div>
            </div>
          </div>

          <div className="card bg-base-100 border border-base-300 shadow-sm">
            <div className="card-body p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-base-content/60 font-medium">Stock faible</p>
                  <p className="text-2xl font-bold text-base-content mt-1">{stats?.lowStockProducts || 0}</p>
                </div>
                <div className="w-10 h-10 bg-error/10 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-error" />
                </div>
              </div>
              <div className="mt-2">
                <span className="text-xs text-base-content/50">Produits a reapprovisionner</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {user?.role === "admin" && stats && (
        <div className="card bg-gradient-to-r from-primary to-primary/80 text-primary-content border-0">
          <div className="card-body p-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm opacity-80 font-medium">Chiffre d'affaires du mois</p>
                  <p className="text-3xl font-bold">{(stats.totalRevenue || 0).toLocaleString()} EUR</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-white/20 rounded-lg px-4 py-2">
                <ArrowUpRight className="w-5 h-5" />
                <span className="font-semibold">+8.3%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card bg-base-100 border border-base-300 shadow-sm">
            <div className="card-body p-0">
              <div className="flex items-center justify-between px-5 py-4 border-b border-base-300">
                <h2 className="font-semibold text-lg text-base-content">Commandes recentes</h2>
                <Link to="/app/orders" className="btn btn-ghost btn-sm text-primary" data-testid="button-view-all-orders">
                  Voir tout
                </Link>
              </div>
              {ordersLoading ? (
                <div className="p-5 space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="animate-pulse flex gap-4">
                      <div className="h-4 bg-base-300 rounded w-20"></div>
                      <div className="h-4 bg-base-300 rounded w-32"></div>
                      <div className="h-4 bg-base-300 rounded w-24"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="table table-zebra">
                    <thead>
                      <tr>
                        <th className="text-xs font-semibold text-base-content/70 uppercase">Ref</th>
                        <th className="text-xs font-semibold text-base-content/70 uppercase">Client</th>
                        <th className="text-xs font-semibold text-base-content/70 uppercase">Statut</th>
                        <th className="text-xs font-semibold text-base-content/70 uppercase text-right">Montant</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map((order) => (
                        <tr key={order.id} className="hover" data-testid={`row-order-${order.id}`}>
                          <td className="font-medium text-base-content">{order.id}</td>
                          <td className="text-base-content/80">{order.client?.companyName || "Client inconnu"}</td>
                          <td>{getStatusBadge(order.status)}</td>
                          <td className="text-right font-medium text-base-content">{parseFloat(order.totalAmount).toLocaleString()} EUR</td>
                        </tr>
                      ))}
                      {recentOrders.length === 0 && (
                        <tr>
                          <td colSpan={4} className="text-center text-base-content/60 py-8">
                            Aucune commande recente
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="card bg-base-100 border border-base-300 shadow-sm">
            <div className="card-body p-5">
              <h3 className="font-semibold text-base-content mb-4">Actions rapides</h3>
              <div className="space-y-2">
                <Link to="/app/orders" className="btn btn-primary btn-block justify-start gap-3" data-testid="button-new-order">
                  <ShoppingCart className="w-5 h-5" />
                  Voir les commandes
                </Link>
                <Link to="/app/stock" className="btn btn-ghost btn-block justify-start gap-3 border border-base-300" data-testid="button-view-stock">
                  <Package className="w-5 h-5" />
                  Voir le stock
                </Link>
                <Link to="/app/deliveries" className="btn btn-ghost btn-block justify-start gap-3 border border-base-300" data-testid="button-track-deliveries">
                  <Truck className="w-5 h-5" />
                  Suivre les livraisons
                </Link>
              </div>
            </div>
          </div>

          {stats && stats.lowStockProducts > 0 && (
            <div className="card bg-error/5 border border-error/20">
              <div className="card-body p-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-error/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-5 h-5 text-error" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-base-content">Alerte stock</h4>
                    <p className="text-sm text-base-content/70 mt-1">
                      {stats.lowStockProducts} produits sont en dessous du seuil minimum.
                    </p>
                    <Link to="/app/stock" className="btn btn-error btn-sm mt-3" data-testid="button-manage-stock">
                      Gerer le stock
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
