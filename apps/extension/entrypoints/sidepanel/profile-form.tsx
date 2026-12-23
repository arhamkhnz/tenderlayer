import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRightIcon, LoaderCircleIcon, LockIcon } from "@keyline-icons/react";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@tenderlayer/ui/components/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@tenderlayer/ui/components/field";
import { Input } from "@tenderlayer/ui/components/input";

import { ProfileConflict, profileDetailsSchema, type ProfileDetails } from "@/lib/profile";

type ProfileFormProps = {
  profile: ProfileDetails | null;
  onSave: (details: ProfileDetails) => Promise<void>;
  onCancel?: () => void;
};

const profileFields = [
  { key: "name", label: "Your name", placeholder: "John Doe" },
  { key: "organization", label: "Organization name", placeholder: "Acme Services" },
] as const;

export function ProfileForm({ profile, onSave, onCancel }: ProfileFormProps) {
  const form = useForm<ProfileDetails>({
    resolver: zodResolver(profileDetailsSchema),
    defaultValues: {
      name: profile?.name ?? "",
      organization: profile?.organization ?? "",
    },
  });
  const { errors, isDirty, isSubmitting } = form.formState;

  async function handleSubmit(details: ProfileDetails) {
    try {
      await onSave(details);
    } catch (error) {
      form.setError("root.storage", {
        type: "storage",
        message:
          error instanceof ProfileConflict
            ? "Your profile changed in another window. Cancel to load the latest details."
            : "Couldn’t save your profile. Please try again.",
      });
    }
  }

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(handleSubmit)}
      aria-busy={isSubmitting}
      aria-labelledby="profile-title"
      className="flex grow flex-col gap-4 pt-4"
    >
      <h1 id="profile-title" className="sr-only">
        {profile ? "Edit profile" : "Set up Tracker"}
      </h1>
      <FieldGroup className="gap-4 px-4">
        {profileFields.map(({ key, label, placeholder }) => (
          <Controller
            key={key}
            control={form.control}
            name={key}
            render={({ field, fieldState }) => (
              <Field className="gap-1.5" data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  autoFocus={profile === null && key === "name"}
                  autoComplete={field.name}
                  placeholder={placeholder}
                  required
                  readOnly={isSubmitting}
                  aria-invalid={fieldState.invalid}
                  aria-describedby={fieldState.invalid ? `${field.name}-error` : undefined}
                />
                {fieldState.invalid && <FieldError id={`${field.name}-error`} errors={[fieldState.error]} />}
              </Field>
            )}
          />
        ))}
        {errors.root?.storage && <FieldError>{errors.root.storage.message}</FieldError>}
      </FieldGroup>
      <footer className="sticky bottom-0 z-10 mt-auto flex shrink-0 flex-col gap-3 border-t bg-background px-4 py-3">
        <Field orientation="horizontal">
          {onCancel && (
            <Button type="button" variant="outline" size="lg" disabled={isSubmitting} onClick={onCancel}>
              Cancel
            </Button>
          )}
          <Button type="submit" size="lg" disabled={isSubmitting || (profile !== null && !isDirty)} className="flex-1">
            {isSubmitting && <LoaderCircleIcon aria-hidden="true" data-icon="inline-start" className="animate-spin" />}
            {isSubmitting ? "Saving…" : profile ? "Save changes" : "Start tracking"}
            {!profile && !isSubmitting && <ArrowRightIcon aria-hidden="true" data-icon="inline-end" />}
          </Button>
        </Field>
        <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
          <LockIcon aria-hidden="true" className="size-3.5" />
          Saved only in this browser profile.
        </p>
      </footer>
    </form>
  );
}
