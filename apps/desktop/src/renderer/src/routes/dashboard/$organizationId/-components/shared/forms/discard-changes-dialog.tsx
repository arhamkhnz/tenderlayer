import { useRef } from "react";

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

export function DiscardChangesDialog({
  open,
  subject,
  onOpenChange,
  onDiscard,
}: {
  open: boolean;
  subject: string;
  onOpenChange: (open: boolean) => void;
  onDiscard: () => void;
}) {
  const keepEditingRef = useRef<HTMLButtonElement>(null);

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent
        initialFocus={keepEditingRef}
        className="w-[calc(100%-3rem)] bg-card text-card-foreground data-[size=default]:max-w-md data-[size=default]:sm:max-w-md"
      >
        <AlertDialogHeader className="flex flex-col items-start gap-1 text-left">
          <AlertDialogTitle className="leading-snug">Discard changes?</AlertDialogTitle>
          <AlertDialogDescription className="text-wrap wrap-anywhere md:text-wrap">
            Your changes to this {subject} haven’t been saved. Discard them and close the form?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="mx-0 mb-0 border-0 bg-transparent p-0">
          <AlertDialogCancel ref={keepEditingRef}>Keep editing</AlertDialogCancel>
          <AlertDialogAction type="button" variant="destructive" onClick={onDiscard}>
            Discard changes
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
