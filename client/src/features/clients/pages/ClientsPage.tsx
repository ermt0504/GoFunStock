import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Client } from "@shared/schema";
import {
  Search,
  Plus,
  MoreHorizontal,
  Eye,
  Edit,
  Mail,
  Phone,
  MapPin,
  Building2,
} from "lucide-react";

export function ClientsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: clients, isLoading } = useQuery<Client[]>({
    queryKey: ["/api/clients"],
  });

  const filteredClients = (clients || []).filter(
    (client) =>
      client.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.contactName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6" data-testid="clients-page">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-base-content">Clients</h1>
          <p className="text-base-content/60 mt-1">Gerez votre portefeuille clients</p>
        </div>
        <button className="btn btn-primary gap-2" data-testid="button-new-client">
          <Plus className="w-5 h-5" />
          Nouveau client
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
                  placeholder="Rechercher par nom, contact ou ville..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="input-search-clients"
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="card bg-base-100 border border-base-300 shadow-sm">
              <div className="card-body p-5 animate-pulse">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-base-300 rounded-lg"></div>
                  <div>
                    <div className="h-4 bg-base-300 rounded w-32 mb-2"></div>
                    <div className="h-3 bg-base-300 rounded w-24"></div>
                  </div>
                </div>
                <div className="h-3 bg-base-300 rounded w-full mb-2"></div>
                <div className="h-3 bg-base-300 rounded w-3/4"></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredClients.map((client) => (
            <div
              key={client.id}
              className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-md transition-shadow"
              data-testid={`card-client-${client.id}`}
            >
              <div className="card-body p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="avatar placeholder">
                      <div className="bg-primary/10 text-primary w-12 rounded-lg">
                        <Building2 className="w-6 h-6" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-base-content">{client.companyName}</h3>
                      <p className="text-sm text-base-content/60">{client.contactName}</p>
                    </div>
                  </div>
                  <div className="dropdown dropdown-end">
                    <button tabIndex={0} className="btn btn-ghost btn-xs btn-square">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                    <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-10 w-48 p-2 shadow-lg border border-base-300">
                      <li><a className="flex items-center gap-2"><Eye className="w-4 h-4" /> Voir le profil</a></li>
                      <li><a className="flex items-center gap-2"><Edit className="w-4 h-4" /> Modifier</a></li>
                      <li><a className="flex items-center gap-2"><Mail className="w-4 h-4" /> Envoyer un email</a></li>
                    </ul>
                  </div>
                </div>

                <div className="divider my-3"></div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-base-content/70">
                    <Mail className="w-4 h-4" />
                    <span className="truncate">{client.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-base-content/70">
                    <Phone className="w-4 h-4" />
                    <span>{client.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-base-content/70">
                    <MapPin className="w-4 h-4" />
                    <span>{client.city}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!isLoading && filteredClients.length === 0 && (
        <div className="card bg-base-100 border border-base-300 p-12 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-base-200 rounded-full flex items-center justify-center">
              <Building2 className="w-8 h-8 text-base-content/40" />
            </div>
            <div>
              <h3 className="font-semibold text-base-content">Aucun client trouve</h3>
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
