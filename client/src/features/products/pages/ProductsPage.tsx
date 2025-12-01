import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Product } from "@shared/schema";
import {
  Search,
  Plus,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  Package,
  AlertTriangle,
} from "lucide-react";

export function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const categories = [...new Set((products || []).map((p) => p.category))];

  const filteredProducts = (products || []).filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const getStockBadge = (stock: number, minStock: number) => {
    if (stock <= minStock * 0.5) {
      return <span className="badge badge-error badge-sm gap-1"><AlertTriangle className="w-3 h-3" />Critique</span>;
    }
    if (stock <= minStock) {
      return <span className="badge badge-warning badge-sm">Faible</span>;
    }
    return <span className="badge badge-success badge-sm">OK</span>;
  };

  return (
    <div className="space-y-6" data-testid="products-page">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-base-content">Produits</h1>
          <p className="text-base-content/60 mt-1">Catalogue des produits Go&Fun</p>
        </div>
        <button className="btn btn-primary gap-2" data-testid="button-new-product">
          <Plus className="w-5 h-5" />
          Nouveau produit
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
                  placeholder="Rechercher par nom ou SKU..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="input-search-products"
                />
              </label>
            </div>
            <select
              className="select select-bordered"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              data-testid="select-category-filter"
            >
              <option value="all">Toutes les categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="card bg-base-100 border border-base-300 shadow-sm">
              <div className="card-body p-5 animate-pulse">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-14 h-14 bg-base-300 rounded-lg"></div>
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
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-md transition-shadow"
              data-testid={`card-product-${product.id}`}
            >
              <div className="card-body p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="avatar placeholder">
                      <div className="bg-primary/10 text-primary w-14 h-14 rounded-lg flex items-center justify-center">
                        <Package className="w-7 h-7" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-base-content">{product.name}</h3>
                      <p className="text-xs font-mono text-base-content/50">{product.sku}</p>
                      <span className="badge badge-ghost badge-sm mt-1">{product.category}</span>
                    </div>
                  </div>
                  <div className="dropdown dropdown-end">
                    <button tabIndex={0} className="btn btn-ghost btn-xs btn-square">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                    <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-10 w-48 p-2 shadow-lg border border-base-300">
                      <li><a className="flex items-center gap-2"><Eye className="w-4 h-4" /> Voir les details</a></li>
                      <li><a className="flex items-center gap-2"><Edit className="w-4 h-4" /> Modifier</a></li>
                      <li className="border-t border-base-300 mt-2 pt-2"><a className="flex items-center gap-2 text-error"><Trash2 className="w-4 h-4" /> Supprimer</a></li>
                    </ul>
                  </div>
                </div>

                <div className="divider my-3"></div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs text-base-content/60 block">Prix unitaire</span>
                    <span className="text-lg font-bold text-primary">{parseFloat(product.price).toFixed(2)} EUR</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-base-content/60 block">Stock</span>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-base-content">{product.stockQuantity}</span>
                      {getStockBadge(product.stockQuantity, product.minStockLevel)}
                    </div>
                  </div>
                </div>

                {product.stockQuantity <= product.minStockLevel && (
                  <div className="mt-3 p-3 bg-warning/10 rounded-lg flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-warning" />
                    <span className="text-sm text-warning">Stock en dessous du seuil ({product.minStockLevel})</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {!isLoading && filteredProducts.length === 0 && (
        <div className="card bg-base-100 border border-base-300 p-12 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-base-200 rounded-full flex items-center justify-center">
              <Package className="w-8 h-8 text-base-content/40" />
            </div>
            <div>
              <h3 className="font-semibold text-base-content">Aucun produit trouve</h3>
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
