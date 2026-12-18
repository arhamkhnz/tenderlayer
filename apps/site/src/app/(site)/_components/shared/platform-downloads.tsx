import { desktop } from "../../_lib/downloads";
import HeroDownloads from "../hero/hero-downloads";

export default function PlatformDownloads({ compact = false }: { compact?: boolean }) {
  return <HeroDownloads compact={compact} downloads={desktop.downloads} />;
}
