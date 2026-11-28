import { useId } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "@tanstack/react-router";
import { useForm } from "react-hook-form";

import { Button } from "@tenderlayer/ui/components/button";
import { Dialog, DialogContent, DialogTitle } from "@tenderlayer/ui/components/dialog";
import { Field, FieldError, FieldGroup, FieldLabel } from "@tenderlayer/ui/components/field";
import { Input } from "@tenderlayer/ui/components/input";
import { toast } from "@tenderlayer/ui/components/toast";

import type { OrganizationRecord } from "@shared/contracts/organizations";
import { createOrganizationSchema, type CreateOrganizationInput } from "@shared/schemas/organizations";

export function OrganizationNameDialog({
  organization,
  onClose,
}: {
  organization?: OrganizationRecord;
  onClose: () => void;
}) {
  const router = useRouter();
  const nameId = useId();
  const form = useForm<CreateOrganizationInput>({
    resolver: zodResolver(createOrganizationSchema),
    defaultValues: { name: organization?.name ?? "" },
  });
  const { errors, isSubmitting } = form.formState;

  async function saveOrganization(values: CreateOrganizationInput) {
    try {
      const api = window.electronAPI.organizations;
      const result = organization
        ? await api.rename({ ...values, organizationId: organization.id })
        : await api.create(values);

      if (!result.ok) {
        for (const { field, message } of result.fieldErrors) {
          form.setError(field, { type: "server", message }, { shouldFocus: true });
        }
        if (result.formError) form.setError("root.server", { message: result.formError });
        return;
      }
    } catch {
      form.setError("root.server", { message: "Couldn’t save the organization. Please try again." });
      return;
    }

    onClose();
    toast.add({ title: organization ? "Organization renamed" : "Organization created", type: "success" });
    void router.invalidate({ filter: (match) => match.routeId === "/dashboard" });
  }

  return (
    <Dialog
      open
      onOpenChange={(open, eventDetails) => {
        if (open) return;
        if (isSubmitting) eventDetails.cancel();
        else onClose();
      }}
    >
      <DialogContent>
        <DialogTitle>{organization ? "Rename organization" : "New organization"}</DialogTitle>
        <form className="flex flex-col gap-4" onSubmit={form.handleSubmit(saveOrganization)} noValidate>
          <FieldGroup className="gap-2">
            <Field className="gap-1" data-invalid={Boolean(errors.name)}>
              <FieldLabel htmlFor={nameId}>Organization name</FieldLabel>
              <Input
                {...form.register("name")}
                id={nameId}
                autoComplete="organization"
                readOnly={isSubmitting}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? `${nameId}-error` : undefined}
                required
              />
              {errors.name && <FieldError id={`${nameId}-error`} errors={[errors.name]} />}
            </Field>
            {errors.root?.server && <FieldError>{errors.root.server.message}</FieldError>}
          </FieldGroup>
          <div className="flex flex-wrap justify-end gap-2">
            <Button type="button" variant="outline" disabled={isSubmitting} onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving…" : organization ? "Save name" : "Create organization"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
