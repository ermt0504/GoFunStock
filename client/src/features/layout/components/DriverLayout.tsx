import { Outlet, Link, useLocation } from "react-router-dom";
import { Truck, History, User } from "lucide-react";

export function DriverLayout() {
  const location = useLocation();

  const navItems = [
    { href: "missions", icon: <Truck className="w-5 h-5" />, label: "Missions" },
    { href: "history", icon: <History className="w-5 h-5" />, label: "Historique" },
    { href: "profile", icon: <User className="w-5 h-5" />, label: "Profil" },
  ];

  const isActive = (href: string) => {
    const currentPath = location.pathname.split("/").pop();
    if (href === "missions" && !["history", "profile"].includes(currentPath || "")) {
      return true;
    }
    return currentPath === href;
  };

  return (
    <div className="min-h-screen bg-base-100 flex flex-col" data-testid="driver-layout">
      <header className="h-14 border-b border-base-300 bg-primary text-primary-content sticky top-0 z-10">
        <div className="h-full px-4 flex items-center justify-between max-w-lg mx-auto">
          <div className="flex items-center gap-2">
            <Truck className="w-6 h-6" />
            <span className="font-bold text-lg">Go&Fun Driver</span>
          </div>
          <div className="badge badge-ghost text-primary-content/80">
            En service
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-auto pb-20">
        <div className="max-w-lg mx-auto">
          <Outlet />
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-base-100 border-t border-base-300 z-50">
        <div className="max-w-lg mx-auto h-full flex items-center justify-around px-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`
                flex flex-col items-center gap-1 px-4 py-2 rounded-lg
                transition-colors duration-150
                ${
                  isActive(item.href)
                    ? "text-primary"
                    : "text-base-content/60 hover:text-base-content"
                }
              `}
              data-testid={`link-driver-${item.href}`}
            >
              {item.icon}
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
