export const unitTypes: [string, string][] = [
  ["PRIVATE_ROOM", "Private room"],
  ["SHARED_ROOM", "Shared room"],
  ["ENTIRE_UNIT", "Entire unit"]
];

export function unitTypeLabel(unitType: string) {
  return (
    unitTypes.find(([value]) => value === unitType)?.[1] ??
    unitType
  );
}
