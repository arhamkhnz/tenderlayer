import ScreenshotFrame from "../../(site)/_components/screenshot-frame";

export default function DashboardWindow() {
  return (
    <div className="w-6xl text-left">
      <ScreenshotFrame>
        <div className="relative aspect-[1600/1000] w-full overflow-hidden">
          <iframe
            src="/embed/dashboard"
            title="TenderLayer dashboard preview"
            width={1600}
            height={1000}
            loading="lazy"
            className="absolute top-0 left-0 block h-250 w-[1600px] max-w-none origin-top-left scale-[0.71875] border-0"
          />
        </div>
      </ScreenshotFrame>
    </div>
  );
}
