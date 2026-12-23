import { useEffect, useState } from "react";

import { LoaderCircleIcon, XIcon } from "@keyline-icons/react";

import { Button } from "@tenderlayer/ui/components/button";
import { Drawer, DrawerClose, DrawerContent, DrawerPortal, DrawerTitle } from "@tenderlayer/ui/components/drawer";
import { FieldError } from "@tenderlayer/ui/components/field";

import { loadProfile, saveProfile, type Profile, type ProfileDetails } from "@/lib/profile";

import { Dashboard } from "./dashboard";
import { ProfileForm } from "./profile-form";

type Screen = { view: "loading" | "error" | "setup" } | { view: "dashboard" | "edit"; profile: Profile };

type TrackerDrawerProps = {
  portalContainer: HTMLElement;
  onClosed: () => void;
};

export function TrackerDrawer({ portalContainer, onClosed }: TrackerDrawerProps) {
  const [screen, setScreen] = useState<Screen>({ view: "loading" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (screen.view !== "loading") return;

    let active = true;
    loadProfile().then(
      (profile) => {
        if (active) setScreen(profile ? { view: "dashboard", profile } : { view: "setup" });
      },
      () => {
        if (active) setScreen({ view: "error" });
      },
    );
    return () => {
      active = false;
    };
  }, [screen.view]);

  async function handleSave(details: ProfileDetails) {
    setSaving(true);
    try {
      const profile = await saveProfile(details);
      setScreen({ view: "dashboard", profile });
    } finally {
      setSaving(false);
    }
  }

  function renderScreen() {
    switch (screen.view) {
      case "loading":
        return (
          <DrawerTitle className="flex items-center gap-2 p-4">
            <LoaderCircleIcon aria-hidden="true" className="size-4 animate-spin" />
            <span role="status">Loading profile…</span>
          </DrawerTitle>
        );
      case "error":
        return (
          <div className="flex flex-col gap-4 p-4">
            <DrawerTitle>Tracker</DrawerTitle>
            <FieldError>Couldn’t load your profile.</FieldError>
            <Button variant="outline" onClick={() => setScreen({ view: "loading" })}>
              Try again
            </Button>
          </div>
        );
      case "setup":
        return <ProfileForm profile={null} onSave={handleSave} />;
      case "edit":
        return (
          <ProfileForm
            profile={screen.profile}
            onSave={handleSave}
            onCancel={() => setScreen({ ...screen, view: "dashboard" })}
          />
        );
      case "dashboard":
        return <Dashboard profile={screen.profile} onEdit={() => setScreen({ ...screen, view: "edit" })} />;
    }
  }

  return (
    <Drawer
      swipeDirection="right"
      defaultOpen
      onOpenChange={(open, details) => {
        if (!open && saving) details.cancel();
      }}
      onOpenChangeComplete={(visible) => {
        if (!visible) queueMicrotask(onClosed);
      }}
    >
      <DrawerPortal container={portalContainer}>
        <DrawerContent className="h-auto w-[calc(100%-1rem)] max-w-sm rounded-xl border shadow-xl [--drawer-inset:0.5rem] [--drawer-bleed-background:transparent]">
          <div className="flex shrink-0 items-center justify-between border-b px-4 py-3">
            <span className="brand-wordmark text-2xl leading-none">TenderLayer</span>
            <DrawerClose
              render={<Button variant="ghost" size="icon-sm" />}
              aria-label="Close Tracker"
              disabled={saving}
            >
              <XIcon aria-hidden="true" />
            </DrawerClose>
          </div>
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">{renderScreen()}</div>
        </DrawerContent>
      </DrawerPortal>
    </Drawer>
  );
}
