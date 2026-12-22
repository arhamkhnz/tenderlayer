import { Button } from "@tenderlayer/ui/components/button";
import { DrawerDescription, DrawerHeader, DrawerTitle } from "@tenderlayer/ui/components/drawer";

import type { ProfileDetails } from "@/lib/profile";

type DashboardProps = {
  profile: ProfileDetails;
  onEdit: () => void;
};

export function Dashboard({ profile, onEdit }: DashboardProps) {
  return (
    <DrawerHeader className="flex-row items-center justify-between gap-4 p-4">
      <div className="flex min-w-0 flex-col gap-1 wrap-anywhere">
        <DrawerTitle>{profile.name}</DrawerTitle>
        <DrawerDescription>{profile.organization}</DrawerDescription>
      </div>
      <Button variant="outline" size="sm" onClick={onEdit}>
        Edit profile
      </Button>
    </DrawerHeader>
  );
}
