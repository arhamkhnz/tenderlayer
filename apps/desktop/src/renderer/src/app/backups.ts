import { createContext, useContext } from "react";

interface BackupsContextValue {
  canStart: boolean;
  message: string | null;
  create: () => void;
  inspect: () => void;
}

export const BackupsContext = createContext<BackupsContextValue | null>(null);

export function useBackups() {
  const context = useContext(BackupsContext);
  if (!context) throw new Error("useBackups must be used within AppBackupsProvider");
  return context;
}
