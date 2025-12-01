import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "./lib/auth-context";

import { AppLayout, ClientLayout, DriverLayout, RoleGuard } from "./features/layout";
import { LoginPage } from "./features/auth";
import { DashboardPage } from "./features/dashboard";
import { OrdersPage } from "./features/orders";
import { ClientsPage } from "./features/clients";
import { ProductsPage } from "./features/products";
import { StockPage } from "./features/stock";
import { DeliveriesPage } from "./features/deliveries";
import { ReportsPage } from "./features/reports";
import { SettingsPage } from "./features/settings";
import { UsersPage } from "./features/users";
import { GeographiePageComponent, geographieLoader } from "./features/admin-geo/pages/GeographiePage";
import {
  ClientValidationPage,
  DriverMissionsPage,
  DriverHistoryPage,
  DriverProfilePage,
} from "./features/public";
import NotFound from "@/pages/not-found";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/app" replace />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/app",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: "orders",
        element: <OrdersPage />,
      },
      {
        path: "clients",
        element: (
          <RoleGuard allowedRoles={["admin", "commercial"]}>
            <ClientsPage />
          </RoleGuard>
        ),
      },
      {
        path: "products",
        element: (
          <RoleGuard allowedRoles={["admin", "gestionnaire_entrepot"]}>
            <ProductsPage />
          </RoleGuard>
        ),
      },
      {
        path: "stock",
        element: (
          <RoleGuard allowedRoles={["admin", "gestionnaire_entrepot"]}>
            <StockPage />
          </RoleGuard>
        ),
      },
      {
        path: "deliveries",
        element: (
          <RoleGuard allowedRoles={["admin", "gestionnaire_entrepot"]}>
            <DeliveriesPage />
          </RoleGuard>
        ),
      },
      {
        path: "reports",
        element: (
          <RoleGuard allowedRoles={["admin"]}>
            <ReportsPage />
          </RoleGuard>
        ),
      },
      {
        path: "users",
        element: (
          <RoleGuard allowedRoles={["admin"]}>
            <UsersPage />
          </RoleGuard>
        ),
      },
      {
        path: "settings",
        element: (
          <RoleGuard allowedRoles={["admin"]}>
            <SettingsPage />
          </RoleGuard>
        ),
      },
      {
        path: "admin/geographie",
        element: (
          <RoleGuard allowedRoles={["admin"]}>
            <GeographiePageComponent />
          </RoleGuard>
        ),
        loader: geographieLoader,
      },
    ],
  },
  {
    path: "/client/:token",
    element: <ClientLayout />,
    children: [
      {
        index: true,
        element: <ClientValidationPage />,
      },
    ],
  },
  {
    path: "/driver/:token",
    element: <DriverLayout />,
    children: [
      {
        index: true,
        element: <DriverMissionsPage />,
      },
      {
        path: "missions",
        element: <DriverMissionsPage />,
      },
      {
        path: "history",
        element: <DriverHistoryPage />,
      },
      {
        path: "profile",
        element: <DriverProfilePage />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <RouterProvider router={router} />
        <Toaster />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
