import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { DeliveryWithDetails } from "@shared/schema";
import {
  Search,
  Filter,
  Plus,
  MoreHorizontal,
  Eye,
  MapPin,
  Truck,
  Clock,
  CheckCircle2,
  XCircle,
  Phone,
  User,
} from "lucide-react";

const statusConfig: Record<string, { label: string; class: string; icon: React.ReactNode }> = {
  assigned: { label: "Assignee", class: "badge-info", icon: <Clock className="w-3 h-3" /> },
  in_progress: { label: "En cours", class: "badge-primary", icon: <Truck className="w-3 h-3" /> },
  completed: { label: "Terminee", class: "badge-success", icon: <CheckCircle2 className="w-3 h-3" /> },
  failed: { label: "Echouee", class: "badge-error", icon: <XCircle className="w-3 h-3" /> },
};

export function DeliveriesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const { data: deliveries, isLoading } = useQuery<DeliveryWithDetails[]>({
    queryKey: ["/api/deliveries"],
  });

  const filteredDeliveries = (deliveries || []).filter((delivery) => {
    const clientName = delivery.order?.client?.companyName || "";
    const driverName = delivery.driver?.fullName || "";
    const matchesSearch =
      delivery.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driverName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || delivery.status === statusFilter;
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

  const formatDateTime = (date: Date | string | null | undefined) => {
    if (!date) return null;
    const d = new Date(date);
    return d.toLocaleString("fr-FR", { 
      day: "2-digit", 
      month: "2-digit", 
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const activeDeliveries = (deliveries || []).filter((d) => d.status === "in_progress").length;
  const pendingDeliveries = (deliveries || []).filter((d) => d.status === "assigned").length;
  const completedToday = (deliveries || []).filter((d) => d.status === "completed").length;

  return (
    <div className="space-y-6" data-testid="deliveries-page">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-base-content">Livraisons</h1>
          <p className="text-base-content/60 mt-1">Suivez et gerez les livraisons</p>
        </div>
        <button className="btn btn-primary gap-2" data-testid="button-new-delivery">
          <Plus className="w-5 h-5" />
          Nouvelle livraison
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card bg-primary text-primary-content border-0">
          <div className="card-body p-4 flex flex-row items-center gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm opacity-80">En cours</p>
              <p className="text-2xl font-bold">{activeDeliveries}</p>
            </div>
          </div>
        </div>
        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body p-4 flex flex-row items-center gap-4">
            <div className="w-12 h-12 bg-info/10 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-info" />
            </div>
            <div>
              <p className="text-sm text-base-content/60">En attente</p>
              <p className="text-2xl font-bold text-base-content">{pendingDeliveries}</p>
            </div>
          </div>
        </div>
        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body p-4 flex flex-row items-center gap-4">
            <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-sm text-base-content/60">Terminees</p>
              <p className="text-2xl font-bold text-base-content">{completedToday}</p>
            </div>
          </div>
        </div>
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
                  placeholder="Rechercher par reference, client ou livreur..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="input-search-deliveries"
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
                <option value="assigned">Assignee</option>
                <option value="in_progress">En cours</option>
                <option value="completed">Terminee</option>
                <option value="failed">Echouee</option>
              </select>
              <button className="btn btn-ghost btn-square" data-testid="button-filter">
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="card bg-base-100 border border-base-300 shadow-sm">
              <div className="card-body p-5 animate-pulse">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-5 bg-base-300 rounded w-24"></div>
                  <div className="h-5 bg-base-300 rounded w-20"></div>
                </div>
                <div className="h-4 bg-base-300 rounded w-full mb-2"></div>
                <div className="h-4 bg-base-300 rounded w-3/4"></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredDeliveries.map((delivery) => (
            <div
              key={delivery.id}
              className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-md transition-shadow"
              data-testid={`card-delivery-${delivery.id}`}
            >
              <div className="card-body p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-semibold text-base-content">{delivery.id}</span>
                      {getStatusBadge(delivery.status)}
                    </div>
                    <p className="text-sm text-base-content/60 mt-1">Commande: {delivery.orderId}</p>
                  </div>
                  <div className="dropdown dropdown-end">
                    <button tabIndex={0} className="btn btn-ghost btn-xs btn-square">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                    <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-10 w-48 p-2 shadow-lg border border-base-300">
                      <li><a className="flex items-center gap-2"><Eye className="w-4 h-4" /> Voir les details</a></li>
                      <li><a className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Suivre sur la carte</a></li>
                    </ul>
                  </div>
                </div>

                <div className="divider my-3"></div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-base-content">{delivery.order?.client?.companyName || "Client inconnu"}</p>
                      <p className="text-xs text-base-content/60 mt-0.5">{delivery.order?.deliveryAddress || "Adresse non disponible"}</p>
                    </div>
                  </div>

                  {delivery.driver ? (
                    <div className="flex items-center gap-3 bg-base-200/50 rounded-lg p-3">
                      <div className="avatar placeholder">
                        <div className="bg-primary/10 text-primary w-10 rounded-full">
                          <User className="w-5 h-5" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-base-content">{delivery.driver.fullName}</p>
                        <p className="text-xs text-base-content/60 flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {delivery.driver.phone}
                        </p>
                      </div>
                      <button className="btn btn-ghost btn-sm btn-circle" data-testid={`button-call-${delivery.id}`}>
                        <Phone className="w-4 h-4 text-primary" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3 bg-warning/10 rounded-lg p-3">
                      <div className="avatar placeholder">
                        <div className="bg-warning/20 text-warning w-10 rounded-full">
                          <User className="w-5 h-5" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-warning">Aucun livreur assigne</p>
                        <p className="text-xs text-base-content/60">Assignez un livreur pour commencer</p>
                      </div>
                      <button className="btn btn-warning btn-sm" data-testid={`button-assign-${delivery.id}`}>
                        Assigner
                      </button>
                    </div>
                  )}
                </div>

                {delivery.startedAt && (
                  <div className="mt-3 flex items-center gap-2 text-xs text-base-content/60">
                    <Clock className="w-3 h-3" />
                    <span>Demarre le {formatDateTime(delivery.startedAt)}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {!isLoading && filteredDeliveries.length === 0 && (
        <div className="card bg-base-100 border border-base-300 p-12 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-base-200 rounded-full flex items-center justify-center">
              <Truck className="w-8 h-8 text-base-content/40" />
            </div>
            <div>
              <h3 className="font-semibold text-base-content">Aucune livraison trouvee</h3>
              <p className="text-sm text-base-content/60 mt-1">
                Essayez de modifier vos criteres de recherche
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
