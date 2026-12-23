import { useEffect, useState } from "react";

import { Button } from "@tenderlayer/ui/components/button";

import { dismissFailure, readFailure, watchFailure } from "@/lib/warnings";

export function RecordingWarning() {
  const [reference, setReference] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let revision = 0;
    function refresh() {
      const current = ++revision;
      void readFailure().then(
        (value) => {
          if (current !== revision) return;
          setReference(value);
          setFailed(false);
        },
        () => {
          if (current === revision) setFailed(true);
        },
      );
    }
    const stop = watchFailure(refresh);
    refresh();
    return () => {
      revision++;
      stop();
    };
  }, []);

  if (!reference && !failed) return null;
  return (
    <div role="alert" className="border-b border-destructive p-4">
      {reference && (
        <p className="wrap-anywhere">
          Tracker had trouble recording submissions. Check your history against GeM. Last affected bid: {reference}.
          Don’t resubmit a bid based on this warning.
        </p>
      )}
      {failed && <p>Couldn’t access recording alerts. Reopen Tracker to retry.</p>}
      {reference && (
        <Button
          variant="outline"
          size="sm"
          className="mt-2"
          onClick={() => dismissFailure().catch(() => setFailed(true))}
        >
          Dismiss
        </Button>
      )}
    </div>
  );
}
