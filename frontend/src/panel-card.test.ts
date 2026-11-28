// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from "vitest";

const calls = vi.hoisted(() => [] as string[]);
vi.mock("./ef/floorplan-card", () => {
  class Stub extends HTMLElement {
    zoomed?: string;
    hass: unknown;
    setConfig(): void {}
    showRoom(room: string, floor?: string): boolean {
      calls.push(`show:${floor}:${room}`);
      this.zoomed = room;
      this.dispatchEvent(new CustomEvent("fp-area-tap", { detail: { areaId: room, floorId: floor, zoomed: true }, bubbles: true }));
      return true;
    }
    resetView(): void {
      calls.push("reset");
      if (!this.zoomed) return;
      const id = this.zoomed;
      this.zoomed = undefined;
      this.dispatchEvent(new CustomEvent("fp-area-tap", { detail: { areaId: id, floorId: "f", zoomed: false }, bubbles: true }));
    }
    tap(room: string): void {
      const zoomed = this.zoomed !== room;
      this.zoomed = zoomed ? room : undefined;
      this.dispatchEvent(new CustomEvent("fp-area-tap", { detail: { areaId: room, floorId: "f", zoomed }, bubbles: true }));
    }
  }
  customElements.define("fp-ef-card", Stub);
  return {};
});

import "./panel-card";
import { FloorplanPanelCard } from "./panel-card";

const ROOMS = [
  { floor: "f", room: "a", entity_id: "switch.grundriss_a" },
  { floor: "f", room: "b", entity_id: "switch.grundriss_b" },
];
const flush = async () => {
  for (let i = 0; i < 6; i++) await new Promise((r) => setTimeout(r, 0));
};

function makeHass(states: Record<string, string>) {
  const hass: any = {
    states: {},
    callService: vi.fn(async () => {}),
    callWS: vi.fn(async (msg: any) => (msg.type.endsWith("/rooms") ? { rooms: ROOMS } : { plan: { ef: { type: "custom:fp-ef-card" } }, revision: 1 })),
    connection: { subscribeMessage: vi.fn(async (cb: any) => { hass.emit = cb; return async () => {}; }) },
  };
  hass.set = (s: Record<string, string>) => {
    hass.states = Object.fromEntries(Object.entries(s).map(([k, v]) => [k, { entity_id: k, state: v, attributes: {} }]));
  };
  hass.set(states);
  return hass;
}

async function mount(hass: any) {
  const el = document.createElement("floorplan-panel-card") as FloorplanPanelCard;
  el.hass = hass;
  document.body.appendChild(el);
  await flush();
  if (!Object.values<any>(hass.states).some((s) => s.state === "on")) calls.length = 0;
  return el;
}
const inner = (el: FloorplanPanelCard) => el.shadowRoot!.querySelector("fp-ef-card") as any;
const push = async (el: FloorplanPanelCard, hass: any, s: Record<string, string>) => {
  hass.set(s);
  el.hass = { ...hass };
  await flush();
};

const OFF = { "switch.grundriss_a": "off", "switch.grundriss_b": "off" };

describe("floorplan-panel-card", () => {
  beforeEach(() => {
    calls.length = 0;
    document.body.innerHTML = "";
  });

  it("liefert Größen und trägt sich nicht doppelt ein", async () => {
    await import("./card-entry");
    await import("./card-entry");
    expect(window.customCards!.filter((c) => c.type === "floorplan-panel-card")).toHaveLength(1);
    const el = await mount(makeHass(OFF));
    expect(el.getCardSize()).toBeGreaterThan(0);
    expect(el.getGridOptions().rows).toBeGreaterThan(0);
  });

  it("Tipp schaltet den Schalter ein und wieder aus", async () => {
    const hass = makeHass(OFF);
    const el = await mount(hass);
    inner(el).tap("a");
    expect(hass.callService).toHaveBeenLastCalledWith("switch", "turn_on", { entity_id: "switch.grundriss_a" });
    await push(el, hass, { ...OFF, "switch.grundriss_a": "on" });
    inner(el).tap("a");
    expect(hass.callService).toHaveBeenLastCalledWith("switch", "turn_off", { entity_id: "switch.grundriss_a" });
    await push(el, hass, OFF);
    expect(calls).toEqual([]);
  });

  it("Schalten per Automation zoomt, Ausschalten zoomt heraus, ohne Dienstaufruf", async () => {
    const hass = makeHass(OFF);
    const el = await mount(hass);
    await push(el, hass, { ...OFF, "switch.grundriss_b": "on" });
    expect(calls).toEqual(["show:f:b"]);
    await push(el, hass, OFF);
    expect(calls).toEqual(["show:f:b", "reset"]);
    expect(hass.callService).not.toHaveBeenCalled();
  });

  it("wendet einen schon aktiven Schalter beim ersten Laden an", async () => {
    const hass = makeHass({ ...OFF, "switch.grundriss_a": "on" });
    await mount(hass);
    expect(calls).toEqual(["show:f:a"]);
    expect(hass.callService).not.toHaveBeenCalled();
  });

  it("wendet den aktiven Schalter nach plan_updated erneut an", async () => {
    const hass = makeHass({ ...OFF, "switch.grundriss_a": "on" });
    await mount(hass);
    hass.emit({ type: "plan_updated", revision: 2 });
    await flush();
    expect(calls).toEqual(["show:f:a", "show:f:a"]);
  });

  it("schnell A, dann B: Zoom springt nicht zurück", async () => {
    const hass = makeHass(OFF);
    const el = await mount(hass);
    inner(el).tap("a");
    inner(el).tap("b");
    expect(inner(el).zoomed).toBe("b");
    await push(el, hass, { ...OFF, "switch.grundriss_a": "on" });
    expect(inner(el).zoomed).toBe("b");
    await push(el, hass, { "switch.grundriss_a": "off", "switch.grundriss_b": "on" });
    expect(inner(el).zoomed).toBe("b");
    expect(calls).toEqual([]);
  });

  it("keine Endlosschleife: programmatischer Zoom ruft keinen Dienst auf", async () => {
    const hass = makeHass(OFF);
    const el = await mount(hass);
    await push(el, hass, { ...OFF, "switch.grundriss_a": "on" });
    await push(el, hass, { ...OFF, "switch.grundriss_a": "on" });
    expect(hass.callService).not.toHaveBeenCalled();
    expect(calls).toEqual(["show:f:a"]);
  });

  it("Tipp ohne passenden Schalter (eigene tap_action) ruft nichts auf", async () => {
    const hass = makeHass(OFF);
    const el = await mount(hass);
    inner(el).tap("ohne_schalter");
    expect(hass.callService).not.toHaveBeenCalled();
  });
});
