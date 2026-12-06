import { useState } from "react";

import { ArrowLeftIcon, BinIcon, MoreHorizontalIcon, PenLineIcon, PlusIcon } from "@keyline-icons/react";
import { createFileRoute, Link, useLoaderData } from "@tanstack/react-router";

import { Button, buttonVariants } from "@tenderlayer/ui/components/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@tenderlayer/ui/components/dropdown-menu";

import { UpdateIndicator } from "@/app/app-updates";
import type { OrganizationRecord } from "@shared/contracts/organizations";

import { OrganizationAvatar } from "./-components/organization-avatar";
import { OrganizationDeleteDialog } from "./-components/organization-delete-dialog";
import { OrganizationNameDialog } from "./-components/organization-name-dialog";

export const Route = createFileRoute("/dashboard/organizations")({
  component: OrganizationsPage,
});

function OrganizationsPage() {
  const { availableOrganizations } = useLoaderData({ from: "/dashboard" });
  const [action, setAction] = useState<
    { type: "create" } | { type: "rename" | "delete"; organization: OrganizationRecord }
  >();

  return (
    <main className="relative min-h-svh bg-background px-6 pt-[max(3.75rem,calc(env(titlebar-area-height,46px)+1rem))] pb-6">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 [app-region:drag] [-webkit-app-region:drag]"
        style={{ height: "env(titlebar-area-height, 46px)" }}
      />
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl leading-none tracking-tighter">Organizations</h1>
          <div className="flex flex-wrap items-center gap-2">
            <UpdateIndicator />
            {availableOrganizations.length > 0 && (
              <Link to="/dashboard" aria-label="Back to dashboard" className={buttonVariants({ variant: "outline" })}>
                <ArrowLeftIcon aria-hidden="true" data-icon="inline-start" />
                Back
              </Link>
            )}
            <Button onClick={() => setAction({ type: "create" })}>
              <PlusIcon aria-hidden="true" data-icon="inline-start" />
              New organization
            </Button>
          </div>
        </header>
        {availableOrganizations.length ? (
          <ul className="divide-y rounded-lg border">
            {availableOrganizations.map((organization) => (
              <li key={organization.id} className="flex items-center gap-2 px-3 py-2">
                <Link
                  to="/dashboard/$organizationId"
                  params={{ organizationId: organization.id }}
                  className="flex min-w-0 flex-1 items-center gap-2 rounded-md px-2 py-2 text-sm hover:bg-muted"
                >
                  <OrganizationAvatar name={organization.name} />
                  <span className="min-w-0 wrap-anywhere">{organization.name}</span>
                </Link>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={<Button variant="ghost" size="icon-sm" aria-label={`Actions for ${organization.name}`} />}
                  >
                    <MoreHorizontalIcon />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-36">
                    <DropdownMenuGroup>
                      <DropdownMenuItem onClick={() => setAction({ type: "rename", organization })}>
                        <PenLineIcon aria-hidden="true" />
                        Rename
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                      <DropdownMenuItem
                        variant="destructive"
                        onClick={() => setAction({ type: "delete", organization })}
                      >
                        <BinIcon aria-hidden="true" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-lg border p-6 text-sm text-muted-foreground">No organizations yet.</p>
        )}
      </div>
      {action?.type === "delete" && (
        <OrganizationDeleteDialog organization={action.organization} onClose={() => setAction(undefined)} />
      )}
      {action && action.type !== "delete" && (
        <OrganizationNameDialog
          organization={action.type === "rename" ? action.organization : undefined}
          onClose={() => setAction(undefined)}
        />
      )}
    </main>
  );
}
