import { useEffect, useState } from "react";

import { LoaderCircleIcon } from "@keyline-icons/react";

import { Button } from "@tenderlayer/ui/components/button";
import { FieldError } from "@tenderlayer/ui/components/field";

import { loadProfile, saveProfile, watchProfile, type Profile, type ProfileDetails } from "@/lib/profile";

import { Dashboard } from "./dashboard";
import { HistoryTools } from "./history-tools";
import { ProfileForm } from "./profile-form";

type Screen = { view: "loading" | "error" | "setup" } | { view: "dashboard" | "edit"; profile: Profile };

export function Tracker() {
  const [screen, setScreen] = useState<Screen>({ view: "loading" });

  useEffect(() => {
    // Setup can finish in another window. An open edit keeps its draft until cancelled.
    return watchProfile((profile) => {
      setScreen((current) => (current.view === "edit" ? current : { view: "dashboard", profile }));
    });
  }, []);

  useEffect(() => {
    if (screen.view !== "loading") return;

    let active = true;
    loadProfile().then(
      (profile) => {
        if (!active) return;
        setScreen((current) => {
          if (current.view !== "loading") return current;
          return profile ? { view: "dashboard", profile } : { view: "setup" };
        });
      },
      () => {
        if (active) setScreen((current) => (current.view === "loading" ? { view: "error" } : current));
      },
    );
    return () => {
      active = false;
    };
  }, [screen.view]);

  async function handleSave(details: ProfileDetails) {
    const profile = await saveProfile(details, screen.view === "edit" ? screen.profile : null);
    setScreen({ view: "dashboard", profile });
  }

  switch (screen.view) {
    case "loading":
      return (
        <h1 className="flex items-center gap-2 p-4 text-base font-medium">
          <LoaderCircleIcon aria-hidden="true" className="size-4 animate-spin" />
          <span role="status">Loading profile…</span>
        </h1>
      );
    case "error":
      return (
        <div className="flex flex-col gap-4 p-4">
          <h1>Tracker</h1>
          <FieldError>Couldn’t load your profile.</FieldError>
          <Button variant="outline" onClick={() => setScreen({ view: "loading" })}>
            Try again
          </Button>
        </div>
      );
    case "setup":
      return (
        <>
          <ProfileForm profile={null} onSave={handleSave} />
          <div className="pb-3">
            <HistoryTools />
          </div>
        </>
      );
    case "edit":
      return (
        <ProfileForm profile={screen.profile} onSave={handleSave} onCancel={() => setScreen({ view: "loading" })} />
      );
    case "dashboard":
      return <Dashboard profile={screen.profile} onEdit={() => setScreen({ ...screen, view: "edit" })} />;
  }
}
