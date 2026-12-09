import type { Metadata } from "next";
import { connection } from "next/server";

import { getAvatarColors } from "@tenderlayer/ui/lib/avatar-colors";

import { version } from "../../../../../desktop/package.json";
import { AppLayout } from "../../_components/dashboard-preview/app-layout";
import DashboardPreview from "../../_components/dashboard-preview/dashboard-preview";
import { ParentScrollBridge } from "../../_components/dashboard-preview/parent-scroll-bridge";

export const metadata: Metadata = {
  title: "TenderLayer dashboard preview",
  robots: { index: false, follow: false },
};

export default async function EmbeddedDashboardPage() {
  await connection();

  return (
    <main className="h-250 w-[1600px] overflow-hidden text-left">
      <ParentScrollBridge />
      <AppLayout version={version} avatarColors={getAvatarColors("Acme Inc").light}>
        <DashboardPreview />
      </AppLayout>
    </main>
  );
}
