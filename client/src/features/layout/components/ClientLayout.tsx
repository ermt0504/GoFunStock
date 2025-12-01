import { Outlet } from "react-router-dom";
import { Package } from "lucide-react";

export function ClientLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-base-100 to-base-200 flex flex-col" data-testid="client-layout">
      <header className="h-16 border-b border-base-300 bg-base-100/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto h-full px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-primary-content" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-base-content">Go&Fun</h1>
              <p className="text-xs text-base-content/60">Validation de commande</p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 py-8 px-4">
        <div className="max-w-3xl mx-auto">
          <Outlet />
        </div>
      </main>

      <footer className="py-6 border-t border-base-300 bg-base-100/50">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-sm text-base-content/60">
            Go&Fun Energy - Tous droits reserves
          </p>
        </div>
      </footer>
    </div>
  );
}
