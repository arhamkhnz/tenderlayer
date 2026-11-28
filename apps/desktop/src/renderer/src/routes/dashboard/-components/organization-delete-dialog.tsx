import { useState } from "react";

import { useRouter } from "@tanstack/react-router";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@tenderlayer/ui/components/alert-dialog";
import { FieldError } from "@tenderlayer/ui/components/field";
import { toast } from "@tenderlayer/ui/components/toast";

import type { OrganizationRecord } from "@shared/contracts/organizations";

export function OrganizationDeleteDialog({
  organization,
  onClose,
}: {
  organization: OrganizationRecord;
  onClose: () => void;
}) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  async function confirmDelete() {
    if (isDeleting) return;
    setIsDeleting(true);
    setError("");

    try {
      const deleted = await window.electronAPI.organizations.delete({ organizationId: organization.id });
      if (deleted) toast.add({ title: "Organization deleted", type: "success" });
    } catch {
      setError("Couldn’t delete the organization. Please try again.");
      setIsDeleting(false);
      return;
    }

    onClose();
    void router.invalidate({ filter: (match) => match.routeId === "/dashboard" });
  }

  return (
    <AlertDialog
      open
      onOpenChange={(open, eventDetails) => {
        if (open) return;
        if (isDeleting) eventDetails.cancel();
        else onClose();
      }}
    >
      <AlertDialogContent className="w-[calc(100%-3rem)] bg-card text-card-foreground data-[size=default]:max-w-md data-[size=default]:sm:max-w-md">
        <AlertDialogHeader className="flex flex-col items-start gap-1 text-left">
          <AlertDialogTitle>Delete organization?</AlertDialogTitle>
          <AlertDialogDescription className="text-wrap wrap-anywhere md:text-wrap">
            The workspace and records for {organization.name} will no longer be available in TenderLayer.
          </AlertDialogDescription>
        </AlertDialogHeader>
        {error && <FieldError>{error}</FieldError>}
        <AlertDialogFooter className="mx-0 mb-0 border-0 bg-transparent p-0">
          <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            type="button"
            variant="destructive"
            disabled={isDeleting}
            onClick={() => void confirmDelete()}
          >
            {isDeleting ? "Deleting…" : "Delete organization"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
