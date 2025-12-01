import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { OrderWithItems } from "@shared/schema";
import {
  Search,
  Filter,
  Plus,
  MoreHorizontal,
  Eye,
  Edit,
  Truck,
  Clock,
  CheckCircle2,
  XCircle,
  Package,
} from "lucide-react";

const statusConfig: Record<string, { label: string; class: string; icon: React.ReactNode }> = {
  pending: { label: "En attente", class: "badge-warning", icon: <Clock className="w-3 h-3" /> },
  validated: { label: "Validee", class: "badge-info", icon: <CheckCircle2 className="w-3 h-3" /> },
  preparing: { label: "En preparation", class: "badge-secondary", icon: <Package className="w-3 h-3" /> },
  ready: { label: "Prete", class: "badge-accent", icon: <CheckCircle2 className="w-3 h-3" /> },
  delivering: { label: "En livraison", class: "badge-primary", icon: <Truck className="w-3 h-3" /> },
  delivered: { label: "Livree", class: "badge-success", icon: <CheckCircle2 className="w-3 h-3" /> },
  cancelled: { label: "Annulee", class: "badge-error", icon: <XCircle className="w-3 h-3" /> },
};

export function OrdersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const { data: orders, isLoading } = useQuery<OrderWithItems[]>({
    queryKey: ["/api/orders"],
  });

  const filteredOrders = (orders || []).filter((order) => {
    const clientName = order.client?.companyName || "";
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      clientName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const config = statusConfig[status];
    if (!config) return <span className="badge badge-ghost">{status}</span>;
    return (
      <span className={`badge ${config.class} badge-sm gap-1`}>
        {config.icon}
        {config.label}
      </span>
    );
  };

  const formatDate = (date: Date | string | null | undefined) => {
    if (!date) return "-";
    const d = new Date(date);
    return d.toLocaleDateString("fr-FR");
  };

  return (
    <div className="space-y-6" data-testid="orders-page">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-base-content">Commandes</h1>
          <p className="text-base-content/60 mt-1">Gerez toutes les commandes clients</p>
        </div>
        <button className="btn btn-primary gap-2" data-testid="button-new-order">
          <Plus className="w-5 h-5" />
          Nouvelle commande
        </button>
      </div>

      <div className="card bg-base-100 border border-base-300 shadow-sm">
        <div className="card-body p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="input input-bordered flex items-center gap-2">
                <Search className="w-4 h-4 opacity-50" />
                <input
                  type="search"
                  className="grow bg-transparent border-none focus:outline-none"
                  placeholder="Rechercher par reference ou client..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="input-search-orders"
                />
              </label>
            </div>
            <div className="flex gap-2">
              <select
                className="select select-bordered"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                data-testid="select-status-filter"
              >
                <option value="all">Tous les statuts</option>
                <option value="pending">En attente</option>
                <option value="validated">Validee</option>
                <option value="preparing">En preparation</option>
                <option value="ready">Prete</option>
                <option value="delivering">En livraison</option>
                <option value="delivered">Livree</option>
                <option value="cancelled">Annulee</option>
              </select>
              <button className="btn btn-ghost btn-square" data-testid="button-filter">
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-base-100 border border-base-300 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-8 space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse flex gap-4 items-center">
                <div className="h-4 bg-base-300 rounded w-20"></div>
                <div className="h-4 bg-base-300 rounded w-32 flex-1"></div>
                <div className="h-6 bg-base-300 rounded w-24"></div>
                <div className="h-4 bg-base-300 rounded w-20"></div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="table">
                <thead className="bg-base-200/50">
                  <tr>
                    <th className="text-xs font-semibold text-base-content/70 uppercase">Reference</th>
                    <th className="text-xs font-semibold text-base-content/70 uppercase">Client</th>
                    <th className="text-xs font-semibold text-base-content/70 uppercase">Statut</th>
                    <th className="text-xs font-semibold text-base-content/70 uppercase text-center">Articles</th>
                    <th className="text-xs font-semibold text-base-content/70 uppercase text-right">Montant</th>
                    <th className="text-xs font-semibold text-base-content/70 uppercase">Date</th>
                    <th className="text-xs font-semibold text-base-content/70 uppercase">Livraison</th>
                    <th className="text-xs font-semibold text-base-content/70 uppercase text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="hover" data-testid={`row-order-${order.id}`}>
                      <td>
                        <span className="font-mono font-medium text-base-content">{order.id}</span>
                      </td>
                      <td>
                        <span className="font-medium text-base-content">{order.client?.companyName || "Client inconnu"}</span>
                      </td>
                      <td>{getStatusBadge(order.status)}</td>
                      <td className="text-center">
                        <span className="badge badge-ghost badge-sm">{order.items?.length || 0}</span>
                      </td>
                      <td className="text-right font-medium text-base-content">{parseFloat(order.totalAmount).toLocaleString()} EUR</td>
                      <td className="text-base-content/70">{formatDate(order.createdAt)}</td>
                      <td className="text-base-content/70">{formatDate(order.deliveryDate)}</td>
                      <td>
                        <div className="flex items-center justify-center gap-1">
                          <button className="btn btn-ghost btn-xs btn-square" aria-label="Voir" data-testid={`button-view-${order.id}`}>
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="btn btn-ghost btn-xs btn-square" aria-label="Modifier" data-testid={`button-edit-${order.id}`}>
                            <Edit className="w-4 h-4" />
                          </button>
                          <div className="dropdown dropdown-end">
                            <button tabIndex={0} className="btn btn-ghost btn-xs btn-square" aria-label="Plus d'actions">
                              <MoreHorizontal className="w-4 h-4" />
                            </button>
                            <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-10 w-48 p-2 shadow-lg border border-base-300">
                              <li><a>Voir les details</a></li>
                              <li><a>Envoyer au client</a></li>
                              <li><a>Creer la livraison</a></li>
                              <li className="border-t border-base-300 mt-2 pt-2"><a className="text-error">Annuler</a></li>
                            </ul>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredOrders.length === 0 && (
                    <tr>
                      <td colSpan={8} className="text-center text-base-content/60 py-8">
                        Aucune commande trouvee
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="px-4 py-3 border-t border-base-300 bg-base-200/30 flex items-center justify-between">
              <span className="text-sm text-base-content/60">
                {filteredOrders.length} commande(s) trouvee(s)
              </span>
              <div className="join">
                <button className="join-item btn btn-sm" data-testid="button-prev-page">Precedent</button>
                <button className="join-item btn btn-sm btn-active">1</button>
                <button className="join-item btn btn-sm" data-testid="button-next-page">Suivant</button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
