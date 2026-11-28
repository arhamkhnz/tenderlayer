import { createFileRoute, Outlet } from "@tanstack/react-router";

import { OrganizationLoadFailure } from "./-components/organization-load-failure";

export const Route = createFileRoute("/dashboard")({
  shouldReload: ({ cause }) => cause === "enter",
  loader: {
    staleReloadMode: "blocking",
    handler: async () => {
      const availableOrganizations = await window.electronAPI.organizations.list();
      return { availableOrganizations };
    },
  },
  component: Outlet,
  errorComponent: OrganizationLoadFailure,
});
