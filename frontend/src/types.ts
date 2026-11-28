/** Der Grundriss liegt als Karten-Konfiguration des Ports unter `plan.ef`. */

export interface Point {
  x: number;
  y: number;
}

export const AREA_TYPES = [
  ["room", "Zimmer"],
  ["balcony", "Balkon"],
  ["hallway", "Flur"],
  ["staircase", "Treppenhaus"],
  ["bathroom", "Bad"],
  ["custom", "Eigene Bezeichnung"],
] as const;
export type AreaType = (typeof AREA_TYPES)[number][0];
