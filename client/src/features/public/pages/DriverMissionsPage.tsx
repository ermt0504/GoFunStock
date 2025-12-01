import { useParams } from "react-router-dom";
import {
  MapPin,
  Phone,
  Navigation,
  Clock,
  Package,
  CheckCircle2,
  ChevronRight,
  AlertCircle,
} from "lucide-react";

const mockMissions = [
  {
    id: "LIV-001",
    orderId: "CMD-005",
    client: "Casino Toulouse",
    contact: "Marie Laurent",
    phone: "05 61 23 45 67",
    address: "45 Rue du Commerce, 31000 Toulouse",
    items: 10,
    status: "current",
    estimatedTime: "15 min",
  },
  {
    id: "LIV-002",
    orderId: "CMD-008",
    client: "Intermarche Blagnac",
    contact: "Paul Martin",
    phone: "05 62 78 90 12",
    address: "12 Avenue des Ailes, 31700 Blagnac",
    items: 6,
    status: "next",
    estimatedTime: "35 min",
  },
  {
    id: "LIV-003",
    orderId: "CMD-009",
    client: "Carrefour Express Toulouse",
    contact: "Sophie Bernard",
    phone: "05 61 34 56 78",
    address: "78 Rue Alsace-Lorraine, 31000 Toulouse",
    items: 8,
    status: "pending",
    estimatedTime: "55 min",
  },
];

export function DriverMissionsPage() {
  const { token } = useParams<{ token: string }>();

  const currentMission = mockMissions.find((m) => m.status === "current");

  return (
    <div className="p-4 space-y-4" data-testid="driver-missions-page">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-base-content">Missions du jour</h1>
          <p className="text-sm text-base-content/60">{mockMissions.length} livraisons a effectuer</p>
        </div>
        <div className="badge badge-primary badge-lg">
          {mockMissions.filter((m) => m.status !== "completed").length} restantes
        </div>
      </div>

      {currentMission && (
        <div className="card bg-primary text-primary-content border-0 shadow-lg">
          <div className="card-body p-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="badge badge-ghost text-primary-content/80 badge-sm">En cours</span>
              <span className="text-xs opacity-70">{currentMission.id}</span>
            </div>
            <h2 className="font-bold text-lg">{currentMission.client}</h2>
            <p className="text-sm opacity-80 flex items-center gap-2 mt-1">
              <MapPin className="w-4 h-4" />
              {currentMission.address}
            </p>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4 opacity-70" />
                <span className="text-sm">{currentMission.items} articles</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 opacity-70" />
                <span className="text-sm">{currentMission.estimatedTime}</span>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <a 
                href={`tel:${currentMission.phone}`}
                className="btn btn-ghost btn-sm flex-1 bg-white/20 hover:bg-white/30 border-0"
                data-testid="button-call-current"
              >
                <Phone className="w-4 h-4" />
                Appeler
              </a>
              <button 
                className="btn btn-ghost btn-sm flex-1 bg-white/20 hover:bg-white/30 border-0"
                data-testid="button-navigate-current"
              >
                <Navigation className="w-4 h-4" />
                Naviguer
              </button>
            </div>
            <button 
              className="btn bg-white text-primary hover:bg-white/90 border-0 w-full mt-3 gap-2"
              data-testid="button-complete-delivery"
            >
              <CheckCircle2 className="w-5 h-5" />
              Marquer comme livree
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        <h3 className="font-semibold text-base-content">Prochaines livraisons</h3>
        {mockMissions
          .filter((m) => m.status !== "current")
          .map((mission, index) => (
            <div
              key={mission.id}
              className="card bg-base-100 border border-base-300 shadow-sm"
              data-testid={`card-mission-${mission.id}`}
            >
              <div className="card-body p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 bg-base-200 rounded-full flex items-center justify-center text-xs font-bold text-base-content">
                        {index + 2}
                      </span>
                      <span className="font-semibold text-base-content">{mission.client}</span>
                    </div>
                    <p className="text-sm text-base-content/60 mt-2 flex items-start gap-2">
                      <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <span>{mission.address}</span>
                    </p>
                    <div className="flex items-center gap-4 mt-3 text-xs text-base-content/50">
                      <span className="flex items-center gap-1">
                        <Package className="w-3 h-3" />
                        {mission.items} articles
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        ~{mission.estimatedTime}
                      </span>
                    </div>
                  </div>
                  <button className="btn btn-ghost btn-sm btn-circle">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
      </div>

      {mockMissions.length === 0 && (
        <div className="card bg-base-100 border border-base-300 p-8 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-success" />
            </div>
            <div>
              <h3 className="font-semibold text-base-content">Toutes les missions terminees</h3>
              <p className="text-sm text-base-content/60 mt-1">
                Beau travail ! Vous avez complete toutes vos livraisons.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
