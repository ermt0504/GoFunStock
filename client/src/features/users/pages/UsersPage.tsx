import { useState } from "react";
import {
  Search,
  Plus,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  User,
  Shield,
  Mail,
} from "lucide-react";

const mockUsers = [
  { id: "1", fullName: "Sophie Martin", username: "admin", email: "admin@goandfun.com", role: "admin", lastLogin: "2024-01-15 09:30" },
  { id: "2", fullName: "Pierre Dubois", username: "commercial", email: "commercial@goandfun.com", role: "commercial", lastLogin: "2024-01-15 08:45" },
  { id: "3", fullName: "Marc Lefebvre", username: "warehouse", email: "warehouse@goandfun.com", role: "gestionnaire_entrepot", lastLogin: "2024-01-14 17:20" },
  { id: "4", fullName: "Claire Bernard", username: "claire.b", email: "claire.b@goandfun.com", role: "commercial", lastLogin: "2024-01-15 10:15" },
  { id: "5", fullName: "Lucas Petit", username: "lucas.p", email: "lucas.p@goandfun.com", role: "gestionnaire_entrepot", lastLogin: "2024-01-13 14:00" },
];

const roleConfig: Record<string, { label: string; class: string }> = {
  admin: { label: "Administrateur", class: "badge-primary" },
  commercial: { label: "Commercial", class: "badge-secondary" },
  gestionnaire_entrepot: { label: "Gestionnaire Entrepot", class: "badge-accent" },
};

export function UsersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const filteredUsers = mockUsers.filter((user) => {
    const matchesSearch =
      user.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.username.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const getRoleBadge = (role: string) => {
    const config = roleConfig[role];
    if (!config) return <span className="badge badge-ghost">{role}</span>;
    return <span className={`badge ${config.class} badge-sm`}>{config.label}</span>;
  };

  return (
    <div className="space-y-6" data-testid="users-page">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-base-content">Utilisateurs</h1>
          <p className="text-base-content/60 mt-1">Gerez les comptes utilisateurs</p>
        </div>
        <button className="btn btn-primary gap-2" data-testid="button-new-user">
          <Plus className="w-5 h-5" />
          Nouvel utilisateur
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body p-4 flex flex-row items-center gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-base-content/60">Administrateurs</p>
              <p className="text-2xl font-bold text-base-content">{mockUsers.filter(u => u.role === "admin").length}</p>
            </div>
          </div>
        </div>
        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body p-4 flex flex-row items-center gap-4">
            <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
              <User className="w-6 h-6 text-secondary" />
            </div>
            <div>
              <p className="text-sm text-base-content/60">Commerciaux</p>
              <p className="text-2xl font-bold text-base-content">{mockUsers.filter(u => u.role === "commercial").length}</p>
            </div>
          </div>
        </div>
        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body p-4 flex flex-row items-center gap-4">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <User className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-sm text-base-content/60">Gestionnaires</p>
              <p className="text-2xl font-bold text-base-content">{mockUsers.filter(u => u.role === "gestionnaire_entrepot").length}</p>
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
                  placeholder="Rechercher par nom, email ou username..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="input-search-users"
                />
              </label>
            </div>
            <select
              className="select select-bordered"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              data-testid="select-role-filter"
            >
              <option value="all">Tous les roles</option>
              <option value="admin">Administrateur</option>
              <option value="commercial">Commercial</option>
              <option value="gestionnaire_entrepot">Gestionnaire Entrepot</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card bg-base-100 border border-base-300 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table">
            <thead className="bg-base-200/50">
              <tr>
                <th className="text-xs font-semibold text-base-content/70 uppercase">Utilisateur</th>
                <th className="text-xs font-semibold text-base-content/70 uppercase">Email</th>
                <th className="text-xs font-semibold text-base-content/70 uppercase">Role</th>
                <th className="text-xs font-semibold text-base-content/70 uppercase">Derniere connexion</th>
                <th className="text-xs font-semibold text-base-content/70 uppercase text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover" data-testid={`row-user-${user.id}`}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar placeholder">
                        <div className="bg-primary/10 text-primary w-10 rounded-full">
                          <span className="text-sm font-semibold">
                            {user.fullName.split(" ").map(n => n[0]).join("").toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <div>
                        <div className="font-medium text-base-content">{user.fullName}</div>
                        <div className="text-xs text-base-content/50">@{user.username}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="flex items-center gap-2 text-base-content/70">
                      <Mail className="w-4 h-4" />
                      {user.email}
                    </span>
                  </td>
                  <td>{getRoleBadge(user.role)}</td>
                  <td className="text-base-content/60">{user.lastLogin}</td>
                  <td>
                    <div className="flex items-center justify-center gap-1">
                      <button className="btn btn-ghost btn-xs btn-square" aria-label="Voir" data-testid={`button-view-${user.id}`}>
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="btn btn-ghost btn-xs btn-square" aria-label="Modifier" data-testid={`button-edit-${user.id}`}>
                        <Edit className="w-4 h-4" />
                      </button>
                      <div className="dropdown dropdown-end">
                        <button tabIndex={0} className="btn btn-ghost btn-xs btn-square" aria-label="Plus d'actions">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                        <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-10 w-48 p-2 shadow-lg border border-base-300">
                          <li><a>Reinitialiser le mot de passe</a></li>
                          <li><a>Desactiver le compte</a></li>
                          <li className="border-t border-base-300 mt-2 pt-2"><a className="text-error">Supprimer</a></li>
                        </ul>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
