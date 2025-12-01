import {
  User,
  Phone,
  Truck,
  Star,
  Calendar,
  Package,
  TrendingUp,
  Settings,
  LogOut,
} from "lucide-react";

const mockDriverProfile = {
  id: "d1",
  fullName: "Antoine Mercier",
  phone: "06 12 34 56 78",
  vehiclePlate: "AB-123-CD",
  startDate: "2023-06-15",
  stats: {
    totalDeliveries: 847,
    thisMonth: 42,
    avgRating: 4.8,
    onTimeRate: 97,
  },
};

export function DriverProfilePage() {
  return (
    <div className="p-4 space-y-4" data-testid="driver-profile-page">
      <div className="card bg-base-100 border border-base-300 shadow-sm">
        <div className="card-body p-5 text-center">
          <div className="avatar placeholder mx-auto">
            <div className="bg-primary text-primary-content w-20 h-20 rounded-full">
              <span className="text-2xl font-bold">
                {mockDriverProfile.fullName.split(" ").map(n => n[0]).join("")}
              </span>
            </div>
          </div>
          <h1 className="text-xl font-bold text-base-content mt-4">
            {mockDriverProfile.fullName}
          </h1>
          <p className="text-sm text-base-content/60">Livreur Go&Fun</p>
          <div className="flex items-center justify-center gap-1 mt-2">
            <Star className="w-4 h-4 text-warning fill-warning" />
            <span className="font-semibold">{mockDriverProfile.stats.avgRating}</span>
            <span className="text-sm text-base-content/50">/ 5</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Package className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-base-content/60">Ce mois</p>
                <p className="text-lg font-bold text-base-content">{mockDriverProfile.stats.thisMonth}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-xs text-base-content/60">A l'heure</p>
                <p className="text-lg font-bold text-success">{mockDriverProfile.stats.onTimeRate}%</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-base-100 border border-base-300 shadow-sm">
        <div className="card-body p-5">
          <h2 className="font-semibold text-base-content mb-4">Informations</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-base-200 rounded-lg flex items-center justify-center">
                <Phone className="w-5 h-5 text-base-content/60" />
              </div>
              <div>
                <p className="text-xs text-base-content/60">Telephone</p>
                <p className="text-base-content">{mockDriverProfile.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-base-200 rounded-lg flex items-center justify-center">
                <Truck className="w-5 h-5 text-base-content/60" />
              </div>
              <div>
                <p className="text-xs text-base-content/60">Vehicule</p>
                <p className="text-base-content font-mono">{mockDriverProfile.vehiclePlate}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-base-200 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-base-content/60" />
              </div>
              <div>
                <p className="text-xs text-base-content/60">Depuis</p>
                <p className="text-base-content">{mockDriverProfile.startDate}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-base-200 rounded-lg flex items-center justify-center">
                <Package className="w-5 h-5 text-base-content/60" />
              </div>
              <div>
                <p className="text-xs text-base-content/60">Total livraisons</p>
                <p className="text-base-content font-semibold">{mockDriverProfile.stats.totalDeliveries}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <button 
          className="btn btn-ghost w-full justify-start gap-3 border border-base-300"
          data-testid="button-settings"
        >
          <Settings className="w-5 h-5" />
          Parametres
        </button>
        <button 
          className="btn btn-ghost w-full justify-start gap-3 text-error border border-base-300"
          data-testid="button-logout"
        >
          <LogOut className="w-5 h-5" />
          Deconnexion
        </button>
      </div>
    </div>
  );
}
