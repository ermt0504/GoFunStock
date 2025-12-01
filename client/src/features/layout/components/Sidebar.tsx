import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Truck,
  Users,
  BarChart3,
  Settings,
  Warehouse,
  FileText,
  X,
} from "lucide-react";
import type { UserRoleType } from "@shared/schema";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  roles: UserRoleType[];
}

const navItems: NavItem[] = [
  {
    label: "Tableau de bord",
    href: "/app",
    icon: <LayoutDashboard className="w-5 h-5" />,
    roles: ["admin", "commercial", "gestionnaire_entrepot"],
  },
  {
    label: "Commandes",
    href: "/app/orders",
    icon: <ShoppingCart className="w-5 h-5" />,
    roles: ["admin", "commercial", "gestionnaire_entrepot"],
  },
  {
    label: "Clients",
    href: "/app/clients",
    icon: <Users className="w-5 h-5" />,
    roles: ["admin", "commercial"],
  },
  {
    label: "Produits",
    href: "/app/products",
    icon: <Package className="w-5 h-5" />,
    roles: ["admin", "gestionnaire_entrepot"],
  },
  {
    label: "Stock",
    href: "/app/stock",
    icon: <Warehouse className="w-5 h-5" />,
    roles: ["admin", "gestionnaire_entrepot"],
  },
  {
    label: "Livraisons",
    href: "/app/deliveries",
    icon: <Truck className="w-5 h-5" />,
    roles: ["admin", "gestionnaire_entrepot"],
  },
  {
    label: "Rapports",
    href: "/app/reports",
    icon: <BarChart3 className="w-5 h-5" />,
    roles: ["admin"],
  },
  {
    label: "Utilisateurs",
    href: "/app/users",
    icon: <FileText className="w-5 h-5" />,
    roles: ["admin"],
  },
  {
    label: "Parametres",
    href: "/app/settings",
    icon: <Settings className="w-5 h-5" />,
    roles: ["admin"],
  },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();
  const { hasRole, user } = useAuth();

  const filteredNavItems = navItems.filter((item) => hasRole(item.roles));

  const isActive = (href: string) => {
    if (href === "/app") {
      return location.pathname === "/app";
    }
    return location.pathname.startsWith(href);
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-64 bg-base-200 border-r border-base-300
          flex flex-col h-full
          transform transition-transform duration-200 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
        data-testid="sidebar"
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-base-300">
          <Link to="/app" className="flex items-center gap-3" data-testid="link-logo">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-content font-bold text-lg">G</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg text-base-content leading-tight">Go&Fun</span>
              <span className="text-xs text-base-content/60">Gestion B2B</span>
            </div>
          </Link>
          <button
            className="btn btn-ghost btn-sm btn-square lg:hidden"
            onClick={onClose}
            aria-label="Close menu"
            data-testid="button-close-sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <ul className="menu menu-md gap-1">
            {filteredNavItems.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className={`
                    flex items-center gap-3 rounded-lg px-3 py-2.5 font-medium
                    transition-colors duration-150
                    ${
                      isActive(item.href)
                        ? "bg-primary text-primary-content"
                        : "hover:bg-base-300 text-base-content"
                    }
                  `}
                  onClick={onClose}
                  data-testid={`link-nav-${item.href.replace(/\//g, "-")}`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-base-300">
          <div className="bg-primary/10 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Package className="w-4 h-4 text-primary-content" />
              </div>
              <div>
                <p className="text-sm font-medium text-base-content">Go&Fun Energy</p>
                <p className="text-xs text-base-content/60">v2.0.0</p>
              </div>
            </div>
            <p className="text-xs text-base-content/70 leading-relaxed">
              Plateforme de gestion des commandes et livraisons B2B.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
