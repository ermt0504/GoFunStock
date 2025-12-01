import {
  CheckCircle2,
  XCircle,
  Clock,
  Package,
  MapPin,
  Calendar,
} from "lucide-react";

const mockHistory = [
  {
    id: "LIV-098",
    client: "Auchan Balma",
    address: "CC Balma Gramont, 31130 Balma",
    items: 12,
    completedAt: "2024-01-15 14:30",
    status: "completed",
    duration: "22 min",
  },
  {
    id: "LIV-097",
    client: "Carrefour Market Ramonville",
    address: "2 Rue de l'Industrie, 31520 Ramonville",
    items: 8,
    completedAt: "2024-01-15 13:45",
    status: "completed",
    duration: "18 min",
  },
  {
    id: "LIV-096",
    client: "Super U Labege",
    address: "Route de Baziege, 31670 Labege",
    items: 15,
    completedAt: "2024-01-15 12:20",
    status: "completed",
    duration: "25 min",
  },
  {
    id: "LIV-095",
    client: "Intermarche Castanet",
    address: "45 Avenue de Toulouse, 31320 Castanet",
    items: 6,
    completedAt: "2024-01-15 11:00",
    status: "failed",
    duration: "-",
    failReason: "Client absent",
  },
  {
    id: "LIV-094",
    client: "Casino Cugnaux",
    address: "12 Place de la Mairie, 31270 Cugnaux",
    items: 10,
    completedAt: "2024-01-14 16:45",
    status: "completed",
    duration: "20 min",
  },
];

export function DriverHistoryPage() {
  const completedToday = mockHistory.filter(
    (m) => m.status === "completed" && m.completedAt.startsWith("2024-01-15")
  ).length;
  const failedToday = mockHistory.filter(
    (m) => m.status === "failed" && m.completedAt.startsWith("2024-01-15")
  ).length;

  return (
    <div className="p-4 space-y-4" data-testid="driver-history-page">
      <div>
        <h1 className="text-xl font-bold text-base-content">Historique</h1>
        <p className="text-sm text-base-content/60">Vos dernieres livraisons</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="card bg-success/10 border border-success/20">
          <div className="card-body p-4 flex flex-row items-center gap-3">
            <div className="w-10 h-10 bg-success/20 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-xs text-base-content/60">Terminees</p>
              <p className="text-xl font-bold text-success">{completedToday}</p>
            </div>
          </div>
        </div>
        <div className="card bg-error/10 border border-error/20">
          <div className="card-body p-4 flex flex-row items-center gap-3">
            <div className="w-10 h-10 bg-error/20 rounded-lg flex items-center justify-center">
              <XCircle className="w-5 h-5 text-error" />
            </div>
            <div>
              <p className="text-xs text-base-content/60">Echouees</p>
              <p className="text-xl font-bold text-error">{failedToday}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-base-content/60">
          <Calendar className="w-4 h-4" />
          <span>Aujourd'hui - 15 janvier 2024</span>
        </div>

        {mockHistory.map((delivery) => (
          <div
            key={delivery.id}
            className="card bg-base-100 border border-base-300 shadow-sm"
            data-testid={`card-history-${delivery.id}`}
          >
            <div className="card-body p-4">
              <div className="flex items-start gap-3">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    delivery.status === "completed"
                      ? "bg-success/10"
                      : "bg-error/10"
                  }`}
                >
                  {delivery.status === "completed" ? (
                    <CheckCircle2 className="w-5 h-5 text-success" />
                  ) : (
                    <XCircle className="w-5 h-5 text-error" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-base-content truncate">
                      {delivery.client}
                    </span>
                    <span className="text-xs text-base-content/50 flex-shrink-0">
                      {delivery.completedAt.split(" ")[1]}
                    </span>
                  </div>
                  <p className="text-xs text-base-content/60 mt-1 flex items-start gap-1">
                    <MapPin className="w-3 h-3 flex-shrink-0 mt-0.5" />
                    <span className="truncate">{delivery.address}</span>
                  </p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-base-content/50">
                    <span className="flex items-center gap-1">
                      <Package className="w-3 h-3" />
                      {delivery.items} articles
                    </span>
                    {delivery.status === "completed" && (
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {delivery.duration}
                      </span>
                    )}
                  </div>
                  {delivery.status === "failed" && delivery.failReason && (
                    <div className="mt-2 px-2 py-1 bg-error/10 rounded text-xs text-error">
                      {delivery.failReason}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
