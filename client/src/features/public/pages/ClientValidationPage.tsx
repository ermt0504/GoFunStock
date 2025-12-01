import { useParams } from "react-router-dom";
import { useState } from "react";
import {
  Package,
  MapPin,
  Calendar,
  CheckCircle2,
  Clock,
  Phone,
  Mail,
  Truck,
  FileText,
} from "lucide-react";

const mockOrder = {
  id: "CMD-001",
  status: "pending",
  client: {
    company: "Carrefour Paris",
    contact: "Jean Dupont",
    email: "j.dupont@carrefour.fr",
    phone: "01 23 45 67 89",
  },
  deliveryAddress: "45 Avenue des Champs-Elysees, 75008 Paris",
  deliveryDate: "2024-01-18",
  items: [
    { id: "1", name: "Go&Fun Classic", quantity: 120, unitPrice: 2.50, total: 300 },
    { id: "2", name: "Go&Fun Zero", quantity: 80, unitPrice: 2.80, total: 224 },
    { id: "3", name: "Go&Fun Tropical", quantity: 60, unitPrice: 2.70, total: 162 },
  ],
  subtotal: 686,
  tax: 137.20,
  total: 823.20,
  notes: "Livraison a l'entree de service, cote parking.",
};

export function ClientValidationPage() {
  const { token } = useParams<{ token: string }>();
  const [isValidating, setIsValidating] = useState(false);
  const [isValidated, setIsValidated] = useState(false);

  const handleValidate = async () => {
    setIsValidating(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsValidated(true);
    setIsValidating(false);
  };

  if (isValidated) {
    return (
      <div className="py-12" data-testid="client-validation-success">
        <div className="card bg-base-100 border border-base-300 shadow-lg">
          <div className="card-body p-8 text-center">
            <div className="mx-auto w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10 text-success" />
            </div>
            <h1 className="text-2xl font-bold text-base-content">Commande validee</h1>
            <p className="text-base-content/60 mt-2 max-w-md mx-auto">
              Merci pour votre validation. Votre commande sera preparee et livree a la date prevue.
            </p>
            <div className="divider my-6"></div>
            <div className="bg-base-200/50 rounded-lg p-4 max-w-sm mx-auto">
              <p className="text-sm text-base-content/60">Reference commande</p>
              <p className="font-mono font-bold text-lg text-primary">{mockOrder.id}</p>
            </div>
            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-base-content/60">
              <Truck className="w-4 h-4" />
              <span>Livraison prevue le {mockOrder.deliveryDate}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-6 space-y-6" data-testid="client-validation-page">
      <div className="text-center mb-8">
        <span className="badge badge-primary badge-lg gap-2 mb-4">
          <FileText className="w-4 h-4" />
          Bon de commande
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-base-content">
          Validation de commande
        </h1>
        <p className="text-base-content/60 mt-2">
          Verifiez les details et validez votre commande
        </p>
      </div>

      <div className="card bg-base-100 border border-base-300 shadow-sm">
        <div className="card-body p-5">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <p className="text-sm text-base-content/60">Reference</p>
              <p className="font-mono font-bold text-lg text-base-content">{mockOrder.id}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-base-content/60">Statut</p>
              <span className="badge badge-warning gap-1 mt-1">
                <Clock className="w-3 h-3" />
                En attente de validation
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body p-5">
            <h2 className="font-semibold text-base-content flex items-center gap-2 mb-4">
              <Package className="w-5 h-5 text-primary" />
              Informations client
            </h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-base-content/60">Entreprise</p>
                <p className="font-medium text-base-content">{mockOrder.client.company}</p>
              </div>
              <div>
                <p className="text-sm text-base-content/60">Contact</p>
                <p className="text-base-content">{mockOrder.client.contact}</p>
              </div>
              <div className="flex items-center gap-2 text-base-content/70">
                <Mail className="w-4 h-4" />
                <span className="text-sm">{mockOrder.client.email}</span>
              </div>
              <div className="flex items-center gap-2 text-base-content/70">
                <Phone className="w-4 h-4" />
                <span className="text-sm">{mockOrder.client.phone}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="card-body p-5">
            <h2 className="font-semibold text-base-content flex items-center gap-2 mb-4">
              <Truck className="w-5 h-5 text-primary" />
              Livraison
            </h2>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-base-content/50 mt-0.5" />
                <div>
                  <p className="text-sm text-base-content/60">Adresse de livraison</p>
                  <p className="text-base-content">{mockOrder.deliveryAddress}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Calendar className="w-4 h-4 text-base-content/50 mt-0.5" />
                <div>
                  <p className="text-sm text-base-content/60">Date prevue</p>
                  <p className="font-medium text-base-content">{mockOrder.deliveryDate}</p>
                </div>
              </div>
              {mockOrder.notes && (
                <div className="bg-base-200/50 rounded-lg p-3 mt-3">
                  <p className="text-xs text-base-content/60 mb-1">Notes</p>
                  <p className="text-sm text-base-content">{mockOrder.notes}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-base-100 border border-base-300 shadow-sm">
        <div className="card-body p-5">
          <h2 className="font-semibold text-base-content mb-4">Detail des articles</h2>
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th className="text-xs font-semibold text-base-content/70 uppercase">Produit</th>
                  <th className="text-xs font-semibold text-base-content/70 uppercase text-center">Quantite</th>
                  <th className="text-xs font-semibold text-base-content/70 uppercase text-right">Prix unitaire</th>
                  <th className="text-xs font-semibold text-base-content/70 uppercase text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {mockOrder.items.map((item) => (
                  <tr key={item.id}>
                    <td className="font-medium text-base-content">{item.name}</td>
                    <td className="text-center">{item.quantity}</td>
                    <td className="text-right text-base-content/70">{item.unitPrice.toFixed(2)} EUR</td>
                    <td className="text-right font-medium text-base-content">{item.total.toFixed(2)} EUR</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="divider my-4"></div>
          <div className="flex flex-col items-end gap-2">
            <div className="flex items-center justify-between w-full max-w-xs">
              <span className="text-base-content/60">Sous-total HT</span>
              <span className="font-medium text-base-content">{mockOrder.subtotal.toFixed(2)} EUR</span>
            </div>
            <div className="flex items-center justify-between w-full max-w-xs">
              <span className="text-base-content/60">TVA (20%)</span>
              <span className="text-base-content">{mockOrder.tax.toFixed(2)} EUR</span>
            </div>
            <div className="flex items-center justify-between w-full max-w-xs pt-2 border-t border-base-300">
              <span className="font-semibold text-base-content">Total TTC</span>
              <span className="text-xl font-bold text-primary">{mockOrder.total.toFixed(2)} EUR</span>
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-primary/5 border border-primary/20">
        <div className="card-body p-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-base-content">Pret a valider ?</h3>
              <p className="text-sm text-base-content/60 mt-1">
                En validant, vous acceptez les conditions de vente.
              </p>
            </div>
            <button
              className={`btn btn-primary btn-lg gap-2 w-full sm:w-auto ${isValidating ? "loading" : ""}`}
              onClick={handleValidate}
              disabled={isValidating}
              data-testid="button-validate-order"
            >
              {isValidating ? (
                <>
                  <span className="loading loading-spinner loading-sm"></span>
                  Validation...
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  Valider la commande
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
