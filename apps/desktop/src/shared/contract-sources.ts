export const contractSources = ["gem", "cppp", "state-eprocurement", "other-portal", "direct", "other"] as const;

export const namedContractSources = ["state-eprocurement", "other-portal", "other"] as const;

export function supportsSourceName(source: (typeof contractSources)[number]) {
  return namedContractSources.some((value) => value === source);
}
