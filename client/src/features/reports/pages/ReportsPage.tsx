import {
  BarChart3,
  TrendingUp,
  Download,
  Calendar,
  FileText,
  PieChart,
} from "lucide-react";

export function ReportsPage() {
  return (
    <div className="space-y-6" data-testid="reports-page">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-base-content">Rapports</h1>
          <p className="text-base-content/60 mt-1">Analyses et statistiques de l'activite</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="select select-bordered select-sm" data-testid="select-period">
            <option>30 derniers jours</option>
            <option>Ce mois</option>
            <option>Ce trimestre</option>
            <option>Cette annee</option>
          </select>
          <button className="btn btn-ghost btn-sm gap-2" data-testid="button-export">
            <Download className="w-4 h-4" />
            Exporter
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-base-content/60">Chiffre d'affaires</p>
                <p className="text-2xl font-bold text-base-content mt-1">156 420 EUR</p>
              </div>
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
            </div>
            <p className="text-xs text-success mt-2">+12.5% vs periode precedente</p>
          </div>
        </div>

        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-base-content/60">Commandes</p>
                <p className="text-2xl font-bold text-base-content mt-1">342</p>
              </div>
              <div className="w-10 h-10 bg-info/10 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-info" />
              </div>
            </div>
            <p className="text-xs text-success mt-2">+8.2% vs periode precedente</p>
          </div>
        </div>

        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-base-content/60">Panier moyen</p>
                <p className="text-2xl font-bold text-base-content mt-1">457 EUR</p>
              </div>
              <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                <PieChart className="w-5 h-5 text-secondary" />
              </div>
            </div>
            <p className="text-xs text-error mt-2">-2.1% vs periode precedente</p>
          </div>
        </div>

        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-base-content/60">Taux de livraison</p>
                <p className="text-2xl font-bold text-base-content mt-1">98.5%</p>
              </div>
              <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-success" />
              </div>
            </div>
            <p className="text-xs text-success mt-2">+0.5% vs periode precedente</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-lg text-base-content">Evolution du CA</h2>
              <BarChart3 className="w-5 h-5 text-base-content/40" />
            </div>
            <div className="h-64 flex items-center justify-center bg-base-200/30 rounded-lg">
              <div className="text-center">
                <BarChart3 className="w-12 h-12 text-base-content/20 mx-auto mb-2" />
                <p className="text-sm text-base-content/50">Graphique a venir</p>
                <p className="text-xs text-base-content/40">Integration Recharts</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-lg text-base-content">Repartition par produit</h2>
              <PieChart className="w-5 h-5 text-base-content/40" />
            </div>
            <div className="h-64 flex items-center justify-center bg-base-200/30 rounded-lg">
              <div className="text-center">
                <PieChart className="w-12 h-12 text-base-content/20 mx-auto mb-2" />
                <p className="text-sm text-base-content/50">Graphique a venir</p>
                <p className="text-xs text-base-content/40">Integration Recharts</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-base-100 border border-base-300 shadow-sm">
        <div className="card-body p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-lg text-base-content">Top clients</h2>
            <button className="btn btn-ghost btn-sm">Voir tout</button>
          </div>
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th className="text-xs font-semibold text-base-content/70 uppercase">Client</th>
                  <th className="text-xs font-semibold text-base-content/70 uppercase text-center">Commandes</th>
                  <th className="text-xs font-semibold text-base-content/70 uppercase text-right">CA Total</th>
                  <th className="text-xs font-semibold text-base-content/70 uppercase text-right">% du CA</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-medium">E.Leclerc Marseille</td>
                  <td className="text-center">31</td>
                  <td className="text-right font-medium">58 900 EUR</td>
                  <td className="text-right text-primary">37.6%</td>
                </tr>
                <tr>
                  <td className="font-medium">Carrefour Paris</td>
                  <td className="text-center">24</td>
                  <td className="text-right font-medium">45 600 EUR</td>
                  <td className="text-right text-primary">29.2%</td>
                </tr>
                <tr>
                  <td className="font-medium">Auchan Lyon</td>
                  <td className="text-center">18</td>
                  <td className="text-right font-medium">32 400 EUR</td>
                  <td className="text-right text-primary">20.7%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
