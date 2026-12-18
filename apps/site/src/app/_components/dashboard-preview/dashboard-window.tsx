import { AppHeader } from "./app-header";
import { AppSidebar } from "./app-sidebar";
import DashboardPreview from "./dashboard-preview";
import ScreenshotFrame from "./screenshot-frame";

export default function DashboardWindow() {
  return (
    <div className="w-6xl text-left">
      <ScreenshotFrame>
        <div className="relative aspect-1600/1000 w-full overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 grid h-250 w-[1600px] origin-top-left scale-[0.71875] grid-cols-[16rem_1fr] grid-rows-[46px_1fr] overflow-hidden bg-background text-foreground select-none"
          >
            <AppHeader />
            <AppSidebar />
            <DashboardPreview />
          </div>
        </div>
      </ScreenshotFrame>
    </div>
  );
}
