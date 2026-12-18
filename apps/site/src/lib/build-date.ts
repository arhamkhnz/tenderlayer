import "server-only";
import { buildDate } from "@/release-data.json";

export const buildTime = new Date(buildDate);
