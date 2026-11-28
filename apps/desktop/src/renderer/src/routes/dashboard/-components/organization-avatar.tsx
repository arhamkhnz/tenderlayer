import type { CSSProperties } from "react";

import { getAvatarColors } from "@tenderlayer/ui/lib/avatar-colors";
import { getInitials } from "@tenderlayer/ui/lib/utils";

export function OrganizationAvatar({ name }: { name: string }) {
  const avatarColors = getAvatarColors(name);

  return (
    <div
      aria-hidden="true"
      className="size-4.5 shrink-0 grid place-items-center text-xs font-mono font-normal rounded-sm bg-(--avatar-bg) text-(--avatar-fg)! ring-1 ring-inset ring-(--avatar-outline) dark:bg-(--avatar-dark-bg) dark:text-(--avatar-dark-fg)! dark:ring-(--avatar-dark-outline)"
      style={
        {
          "--avatar-bg": avatarColors.light.background,
          "--avatar-fg": avatarColors.light.foreground,
          "--avatar-outline": avatarColors.light.outline,
          "--avatar-dark-bg": avatarColors.dark.background,
          "--avatar-dark-fg": avatarColors.dark.foreground,
          "--avatar-dark-outline": avatarColors.dark.outline,
        } as CSSProperties
      }
    >
      {getInitials(name, 1)}
    </div>
  );
}
