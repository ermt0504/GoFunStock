import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Product } from "@shared/schema";
import {
  Search,
  Download,
  Upload,
  AlertTriangle,
  Package,
  RefreshCw,
} from "lucide-react";

export function StockPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [stockFilter, setStockFilter] = useState("all");
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const { data: products, isLoading, refetch } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const filteredStock = (products || []).filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (stockFilter === "low") {
      return matchesSearch && item.stockQuantity <= item.minStockLevel;
    }
    if (stockFilter === "critical") {
      return matchesSearch && item.stockQuantity <= item.minStockLevel * 0.5;
    }
    return matchesSearch;
  });

  const toggleSelection = (id: string) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selectedItems.length === filteredStock.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(filteredStock.map((i) => i.id));
    }
  };

  const getStockStatus = (stock: number, minStock: number) => {
    const ratio = stock / minStock;
    if (ratio <= 0.5) return { class: "text-error", bg: "bg-error/10", label: "Critique" };
    if (ratio <= 1) return { class: "text-warning", bg: "bg-warning/10", label: "Faible" };
    return { class: "text-success", bg: "bg-success/10", label: "Normal" };
  };

  const lowStockCount = (products || []).filter((i) => i.stockQuantity <= i.minStockLevel).length;
  const criticalStockCount = (products || []).filter((i) => i.stockQuantity <= i.minStockLevel * 0.5).length;

  return (
    <div className="space-y-6" data-testid="stock-page">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-base-content">Gestion du stock</h1>
          <p className="text-base-content/60 mt-1">Suivez et gerez les niveaux de stock</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn btn-ghost gap-2" data-testid="button-export-stock">
            <Download className="w-4 h-4" />
            Exporter
          </button>
          <button className="btn btn-primary gap-2" data-testid="button-import-stock">
            <Upload className="w-4 h-4" />
            Importer
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body p-4 flex flex-row items-center gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-base-content/60">Total produits</p>
              <p className="text-2xl font-bold text-base-content">{products?.length || 0}</p>
            </div>
          </div>
        </div>
        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body p-4 flex flex-row items-center gap-4">
            <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-warning" />
            </div>
            <div>
              <p className="text-sm text-base-content/60">Stock faible</p>
              <p className="text-2xl font-bold text-warning">{lowStockCount}</p>
            </div>
          </div>
        </div>
        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body p-4 flex flex-row items-center gap-4">
            <div className="w-12 h-12 bg-error/10 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-error" />
            </div>
            <div>
              <p className="text-sm text-base-content/60">Stock critique</p>
              <p className="text-2xl font-bold text-error">{criticalStockCount}</p>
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
                  placeholder="Rechercher par nom ou SKU..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="input-search-stock"
                />
              </label>
            </div>
            <div className="flex gap-2">
              <select
                className="select select-bordered"
                value={stockFilter}
                onChange={(e) => setStockFilter(e.target.value)}
                data-testid="select-stock-filter"
              >
                <option value="all">Tous les niveaux</option>
                <option value="low">Stock faible</option>
                <option value="critical">Stock critique</option>
              </select>
              <button className="btn btn-ghost btn-square" onClick={() => refetch()} data-testid="button-refresh">
                <RefreshCw className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {selectedItems.length > 0 && (
        <div className="alert bg-primary/10 border-primary/20">
          <div className="flex items-center justify-between w-full">
            <span className="font-medium">{selectedItems.length} produit(s) selectionne(s)</span>
            <div className="flex items-center gap-2">
              <button className="btn btn-sm btn-ghost">Ajuster le stock</button>
              <button className="btn btn-sm btn-primary">Commander</button>
            </div>
          </div>
        </div>
      )}

      <div className="card bg-base-100 border border-base-300 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-8 space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse flex gap-4 items-center">
                <div className="h-4 w-4 bg-base-300 rounded"></div>
                <div className="h-4 bg-base-300 rounded w-32"></div>
                <div className="h-4 bg-base-300 rounded w-24"></div>
                <div className="h-4 bg-base-300 rounded w-20 flex-1"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="table">
              <thead className="bg-base-200/50">
                <tr>
                  <th>
                    <input
                      type="checkbox"
                      className="checkbox checkbox-sm"
                      checked={selectedItems.length === filteredStock.length && filteredStock.length > 0}
                      onChange={toggleAll}
                      data-testid="checkbox-select-all"
                    />
                  </th>
                  <th className="text-xs font-semibold text-base-content/70 uppercase">Produit</th>
                  <th className="text-xs font-semibold text-base-content/70 uppercase">SKU</th>
                  <th className="text-xs font-semibold text-base-content/70 uppercase">Categorie</th>
                  <th className="text-xs font-semibold text-base-content/70 uppercase text-center">Stock actuel</th>
                  <th className="text-xs font-semibold text-base-content/70 uppercase text-center">Seuil min</th>
                  <th className="text-xs font-semibold text-base-content/70 uppercase text-center">Statut</th>
                </tr>
              </thead>
              <tbody>
                {filteredStock.map((item) => {
                  const status = getStockStatus(item.stockQuantity, item.minStockLevel);
                  return (
                    <tr key={item.id} className="hover" data-testid={`row-stock-${item.id}`}>
                      <td>
                        <input
                          type="checkbox"
                          className="checkbox checkbox-sm"
                          checked={selectedItems.includes(item.id)}
                          onChange={() => toggleSelection(item.id)}
                          data-testid={`checkbox-${item.id}`}
                        />
                      </td>
                      <td className="font-medium text-base-content">{item.name}</td>
                      <td className="font-mono text-sm text-base-content/70">{item.sku}</td>
                      <td><span className="badge badge-ghost badge-sm">{item.category}</span></td>
                      <td className="text-center">
                        <span className={`font-semibold ${status.class}`}>{item.stockQuantity}</span>
                      </td>
                      <td className="text-center text-base-content/60">{item.minStockLevel}</td>
                      <td className="text-center">
                        <span className={`badge badge-sm ${status.bg} ${status.class} border-0`}>
                          {status.label}
                        </span>
                      </td>
                    </tr>
                  );
                })}
                {filteredStock.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-center text-base-content/60 py-8">
                      Aucun produit trouve
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
