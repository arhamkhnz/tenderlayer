import { Outlet, createRootRoute } from "@tanstack/react-router";

import { Toaster } from "@tenderlayer/ui/components/toast";

import { AppBackupsProvider } from "@/app/app-backups";
import { AppUpdatesProvider } from "@/app/app-updates";
import { PageNotFound } from "@/app/page-not-found";

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: PageNotFound,
});

function RootLayout() {
  return (
    <AppUpdatesProvider>
      <AppBackupsProvider>
        <div className="antialiased">
          <Outlet />
          <Toaster />
        </div>
      </AppBackupsProvider>
    </AppUpdatesProvider>
  );
}
