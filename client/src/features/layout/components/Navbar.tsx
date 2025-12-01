import { Menu, Bell, Search, LogOut, User, Moon, Sun } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { useState, useEffect } from "react";

interface NavbarProps {
  onMenuToggle: () => void;
}

export function Navbar({ onMenuToggle }: NavbarProps) {
  const { user, logout } = useAuth();
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("goandfun_theme") as "light" | "dark" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme === "dark" ? "goandfun-dark" : "goandfun");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("goandfun_theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme === "dark" ? "goandfun-dark" : "goandfun");
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "admin":
        return <span className="badge badge-primary badge-sm">Admin</span>;
      case "commercial":
        return <span className="badge badge-secondary badge-sm">Commercial</span>;
      case "gestionnaire_entrepot":
        return <span className="badge badge-accent badge-sm">Entrepot</span>;
      default:
        return null;
    }
  };

  return (
    <header 
      className="navbar bg-base-100 border-b border-base-300 h-16 px-4 lg:px-6 sticky top-0 z-50"
      data-testid="navbar"
    >
      <div className="flex-none lg:hidden">
        <button
          className="btn btn-square btn-ghost"
          onClick={onMenuToggle}
          aria-label="Toggle menu"
          data-testid="button-menu-toggle"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 px-2 lg:px-0">
        <div className="form-control hidden md:block">
          <div className="input-group">
            <label className="input input-bordered input-sm flex items-center gap-2 bg-base-200/50 w-64 lg:w-80">
              <Search className="w-4 h-4 opacity-50" />
              <input 
                type="search" 
                className="grow bg-transparent border-none focus:outline-none text-sm" 
                placeholder="Rechercher..." 
                data-testid="input-search"
              />
            </label>
          </div>
        </div>
      </div>

      <div className="flex-none gap-2">
        <button
          className="btn btn-ghost btn-circle btn-sm"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          data-testid="button-theme-toggle"
        >
          {theme === "light" ? (
            <Moon className="w-4 h-4" />
          ) : (
            <Sun className="w-4 h-4" />
          )}
        </button>

        <div className="dropdown dropdown-end">
          <button 
            tabIndex={0}
            className="btn btn-ghost btn-circle btn-sm indicator"
            aria-label="Notifications"
            data-testid="button-notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="indicator-item badge badge-primary badge-xs">3</span>
          </button>
          <ul 
            tabIndex={0}
            className="dropdown-content menu bg-base-100 rounded-box z-50 w-72 p-2 shadow-lg border border-base-300 mt-2"
          >
            <li className="menu-title text-xs">Notifications</li>
            <li>
              <a className="flex flex-col items-start py-3">
                <span className="font-medium text-sm">Nouvelle commande</span>
                <span className="text-xs text-base-content/60">Client ABC - il y a 5 min</span>
              </a>
            </li>
            <li>
              <a className="flex flex-col items-start py-3">
                <span className="font-medium text-sm">Stock faible</span>
                <span className="text-xs text-base-content/60">Go&Fun Classic - 5 unites</span>
              </a>
            </li>
            <li>
              <a className="flex flex-col items-start py-3">
                <span className="font-medium text-sm">Livraison terminee</span>
                <span className="text-xs text-base-content/60">Mission #1234 - il y a 1h</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="dropdown dropdown-end">
          <button 
            tabIndex={0}
            className="btn btn-ghost gap-2 normal-case"
            data-testid="button-user-menu"
          >
            <div className="avatar placeholder">
              <div className="bg-primary text-primary-content w-8 rounded-full">
                <span className="text-xs font-semibold">
                  {user?.fullName?.split(" ").map(n => n[0]).join("").toUpperCase() || "U"}
                </span>
              </div>
            </div>
            <div className="hidden lg:flex flex-col items-start">
              <span className="text-sm font-medium">{user?.fullName || "Utilisateur"}</span>
              {user?.role && getRoleBadge(user.role)}
            </div>
          </button>
          <ul 
            tabIndex={0}
            className="dropdown-content menu bg-base-100 rounded-box z-50 w-52 p-2 shadow-lg border border-base-300 mt-2"
          >
            <li>
              <a className="flex items-center gap-2" data-testid="link-profile">
                <User className="w-4 h-4" />
                Mon profil
              </a>
            </li>
            <li className="border-t border-base-300 mt-2 pt-2">
              <button 
                onClick={logout}
                className="flex items-center gap-2 text-error"
                data-testid="button-logout"
              >
                <LogOut className="w-4 h-4" />
                Deconnexion
              </button>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
