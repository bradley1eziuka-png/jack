import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    // /Services/Kitchen-Renovations must 404 rather than duplicate the canonical lowercase URL.
    caseSensitive: true,
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
