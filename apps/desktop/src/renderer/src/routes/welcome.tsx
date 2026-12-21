import { zodResolver } from "@hookform/resolvers/zod";
import { HistoryIcon } from "@keyline-icons/react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@tenderlayer/ui/components/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@tenderlayer/ui/components/field";
import { Input } from "@tenderlayer/ui/components/input";
import { Spinner } from "@tenderlayer/ui/components/spinner";

import { UpdateIndicator } from "@/app/app-updates";
import { useBackups } from "@/app/backups";
import { createOrganizationSchema, type CreateOrganizationInput } from "@shared/schemas/organizations";

export const Route = createFileRoute("/welcome")({
  component: WelcomePage,
});

function WelcomePage() {
  const navigate = useNavigate();
  const { canStart, inspect, message } = useBackups();
  const form = useForm<CreateOrganizationInput>({
    resolver: zodResolver(createOrganizationSchema),
    defaultValues: {
      name: "",
    },
  });

  async function handleSubmit(values: CreateOrganizationInput) {
    try {
      const result = await window.electronAPI.organizations.create(values);
      if (!result.ok) {
        for (const [index, { field, message }] of result.fieldErrors.entries()) {
          form.setError(field, { type: "server", message }, { shouldFocus: index === 0 });
        }
        if (result.formError) {
          form.setError("root.server", { type: "server", message: result.formError });
        }
        return;
      }

      await navigate({ to: "/dashboard/$organizationId", params: { organizationId: result.organizationId } });
    } catch {
      form.setError("root.server", {
        type: "server",
        message: "Unable to create the organization. Please try again.",
      });
    }
  }

  return (
    <main className="relative grid min-h-screen place-items-center px-4 py-[calc(env(titlebar-area-height,46px)+1rem)]">
      <div
        className="absolute inset-x-0 top-0 z-50 flex items-center justify-end gap-2 px-4 [app-region:drag] [-webkit-app-region:drag]"
        style={{ height: "env(titlebar-area-height, 46px)" }}
      >
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="text-muted-foreground [app-region:no-drag] [-webkit-app-region:no-drag]"
          disabled={!canStart || form.formState.isSubmitting}
          title={message ?? undefined}
          onClick={inspect}
        >
          <HistoryIcon aria-hidden="true" data-icon="inline-start" />
          Restore backup
        </Button>
        <UpdateIndicator compact />
      </div>
      <section aria-labelledby="welcome-title" className="relative flex w-full max-w-md flex-col gap-6 text-foreground">
        <header className="flex flex-col gap-3">
          <h1 id="welcome-title" className="flex flex-col items-start gap-1">
            <span className="leading-5 text-sm text-muted-foreground">Welcome to</span>
            <span className="brand-wordmark text-4xl leading-none">TenderLayer</span>
          </h1>
          <p className="text-sm leading-5 text-muted-foreground">
            Create your organization to manage active tenders, contracts, and day-to-day operations from one local
            workspace.
          </p>
        </header>

        <div className="flex flex-col gap-4">
          <form onSubmit={form.handleSubmit(handleSubmit)} noValidate>
            <FieldGroup>
              <Controller
                name="name"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="organization-name">Organization name</FieldLabel>
                    <Input
                      {...field}
                      id="organization-name"
                      placeholder="Acme Services"
                      autoComplete="organization"
                      autoFocus
                      aria-invalid={fieldState.invalid}
                      aria-describedby={
                        fieldState.invalid ? "organization-name-error" : "organization-name-description"
                      }
                      readOnly={form.formState.isSubmitting}
                      required
                    />
                    {fieldState.invalid ? (
                      <FieldError id="organization-name-error" errors={[fieldState.error]} />
                    ) : (
                      <FieldDescription id="organization-name-description">
                        Choose a workspace name. A short name or abbreviation is fine. You can add your legal name in
                        settings.
                      </FieldDescription>
                    )}
                  </Field>
                )}
              />

              {form.formState.errors.root?.server && (
                <FieldError>{form.formState.errors.root.server.message}</FieldError>
              )}

              <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Spinner data-icon="inline-start" />}
                {form.formState.isSubmitting ? "Creating..." : "Create organization"}
              </Button>
            </FieldGroup>
          </form>

          <p className="text-center text-xs leading-5 text-muted-foreground">
            Your data is stored locally on this device.
          </p>
        </div>
      </section>
    </main>
  );
}
