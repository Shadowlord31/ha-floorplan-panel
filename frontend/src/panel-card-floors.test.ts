// @vitest-environment happy-dom
import { describe, expect, it, vi } from "vitest";
import "./ef/floorplan-card";
import "./panel-card";
import { FloorplanPanelCard } from "./panel-card";

const sq = (x: number) => [
  { x, y: 0 },
  { x: x + 100, y: 0 },
  { x: x + 100, y: 100 },
  { x, y: 100 },
];
const EF = {
  type: "custom:fp-ef-card",
  floors: [
    { id: "f1", name: "EG", areas: [{ id: "a", name: "A", points: sq(0) }] },
    { id: "f2", name: "OG", areas: [{ id: "b", name: "B", points: sq(0) }] },
  ],
};
const ROOMS = [
  { floor: "f1", room: "a", entity_id: "switch.grundriss_a" },
  { floor: "f2", room: "b", entity_id: "switch.grundriss_b" },
];
const flush = async () => {
  for (let i = 0; i < 6; i++) await new Promise((r) => setTimeout(r, 0));
};

function makeHass(on: string) {
  const hass: any = {
    states: {},
    callService: vi.fn(async () => {}),
    callWS: vi.fn(async (msg: any) => (msg.type.endsWith("/rooms") ? { rooms: ROOMS } : { plan: { ef: EF }, revision: 1 })),
    connection: { subscribeMessage: vi.fn(async () => async () => {}) },
  };
  for (const r of ROOMS) hass.states[r.entity_id] = { entity_id: r.entity_id, state: r.entity_id === on ? "on" : "off", attributes: {} };
  return hass;
}

describe("Etagenwechsel mit echter fp-ef-card", () => {
  it("meldet das Abwählen mit der alten Etagen-ID und schaltet den Schalter aus", async () => {
    const hass = makeHass("switch.grundriss_a");
    const el = document.createElement("floorplan-panel-card") as FloorplanPanelCard;
    el.hass = hass;
    document.body.appendChild(el);
    await flush();
    const card = el.shadowRoot!.querySelector("fp-ef-card") as any;
    expect(card._zoomedAreaId).toBe("a");
    expect(card._activeFloorId).toBe("f1");

    const events: any[] = [];
    card.addEventListener("fp-area-tap", (e: CustomEvent) => events.push(e.detail));
    hass.callService.mockClear();
    card._goToFloor([{ id: "f1" }, { id: "f2" }], "f2");
    await flush();

    expect(events).toEqual([{ areaId: "a", floorId: "f1", zoomed: false }]);
    expect(card._activeFloorId).toBe("f2");
    expect(hass.callService).toHaveBeenCalledWith("switch", "turn_off", { entity_id: "switch.grundriss_a" });
  });

  it("erster Tipp nach dem Neuladen (_activeFloorId undefined) schaltet den Schalter ein", async () => {
    const hass = makeHass("");
    const el = document.createElement("floorplan-panel-card") as FloorplanPanelCard;
    el.hass = hass;
    document.body.appendChild(el);
    await flush();
    const card = el.shadowRoot!.querySelector("fp-ef-card") as any;
    card._activeFloorId = undefined;
    hass.callService.mockClear();

    card._onAreaClick({ id: "a" });
    await flush();

    expect(hass.callService).toHaveBeenCalledWith("switch", "turn_on", { entity_id: "switch.grundriss_a" });
  });

  it("erster Etagenwechsel nach dem Neuladen meldet die verlassene Etage", async () => {
    const hass = makeHass("switch.grundriss_a");
    const el = document.createElement("floorplan-panel-card") as FloorplanPanelCard;
    el.hass = hass;
    document.body.appendChild(el);
    await flush();
    const card = el.shadowRoot!.querySelector("fp-ef-card") as any;
    card._activeFloorId = undefined;
    const events: any[] = [];
    card.addEventListener("fp-area-tap", (e: CustomEvent) => events.push(e.detail));
    hass.callService.mockClear();

    card._goToFloor([{ id: "f1" }, { id: "f2" }], "f2");
    await flush();

    expect(events).toEqual([{ areaId: "a", floorId: "f1", zoomed: false }]);
    expect(hass.callService).toHaveBeenCalledWith("switch", "turn_off", { entity_id: "switch.grundriss_a" });
  });
});
