import { Layout } from "@/components/Layout";
import { AskPage } from "@/pages/AskPage";
import { DashboardPage } from "@/pages/DashboardPage";
import { RecommendedPage } from "@/pages/RecommendedPage";
import { SearchPage } from "@/pages/SearchPage";
import { TipDetailPage } from "@/pages/TipDetailPage";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/dashboard" });
  },
  component: () => null,
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: DashboardPage,
});

const searchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/search",
  component: SearchPage,
});

const recommendedRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/recommended",
  component: RecommendedPage,
});

const tipDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/tips/$id",
  component: TipDetailPage,
});

const askRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/ask",
  component: AskPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  dashboardRoute,
  searchRoute,
  recommendedRoute,
  tipDetailRoute,
  askRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
