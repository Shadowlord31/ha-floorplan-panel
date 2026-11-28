/**
 * Lovelace-Karte `custom:floorplan-panel-card`: dünne Hülle um `fp-ef-card`.
 *
 * Der Plan kommt per WebSocket aus dem Speicher der Integration. Die Raum-Schalter
 * (`switch.grundriss_<raum>`) sind die einzige Quelle für den Zoom: ein Tipp schaltet den Schalter,
 * der Zoom folgt dem Schalterzustand – auch bei Schalten per Automation oder Dienst.
 */
import { LitElement, css, html } from "lit";
import { property, state } from "lit/decorators.js";
import { defineElement } from "./define";
import type { HomeAssistant } from "./ha";
import "./ef/floorplan-card";

const DOMAIN = "floorplan_panel";
const PENDING_MS = 3000;

type RawPlan = Record<string, unknown> & { ef?: Record<string, unknown> };
type PanelEvent = { type: "plan_updated"; revision: number } | { type: "rooms_updated" };
interface RoomEntry {
  floor: string;
  room: string;
  entity_id: string;
}
interface FpCard extends HTMLElement {
  hass?: unknown;
  setConfig(config: Record<string, unknown>): void;
  showRoom(room: string, floor?: string | null): boolean;
  resetView(): void;
}

export const roomKey = (floor: string, room: string): string => `${floor}:${room}`;

@defineElement("floorplan-panel-card")
export class FloorplanPanelCard extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _plan?: RawPlan;
  @state() private _error?: string;

  private _rooms = new Map<string, RoomEntry>();
  private _unsub?: () => void;
  private _subscribing = false;
  private _loading = false;
  private _suppress = false;
  private _applied: string | null | undefined;
  private _pending?: { key: string | null; until: number };
  private _pendingTimer?: ReturnType<typeof setTimeout>;
  private _configured?: RawPlan;

  public static getStubConfig(): Record<string, unknown> {
    return {};
  }

  public setConfig(_config: Record<string, unknown>): void {}

  public getCardSize(): number {
    return 6;
  }

  public getGridOptions() {
    return { columns: 12, rows: 8, min_columns: 6, min_rows: 4 };
  }

  connectedCallback(): void {
    super.connectedCallback();
    if (this.hass) void this._start();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._unsub?.();
    this._unsub = undefined;
    clearTimeout(this._pendingTimer);
  }

  protected willUpdate(): void {
    if (this.hass && this.isConnected && !this._unsub && !this._subscribing && !this._loading) void this._start();
  }

  protected updated(): void {
    const card = this._card();
    if (!card) return;
    card.hass = this.hass;
    if (this._plan && this._configured !== this._plan) {
      this._configured = this._plan;
      try {
        card.setConfig(structuredClone(this._plan.ef ?? { type: "custom:fp-ef-card" }));
      } catch (err: any) {
        this._error = err?.message ?? String(err);
        return;
      }
      this._applied = undefined;
    }
    this._sync();
  }

  private _card(): FpCard | null {
    return this.renderRoot.querySelector<FpCard>("fp-ef-card");
  }

  private async _start(): Promise<void> {
    const hass = this.hass;
    if (!hass) return;
    this._subscribing = true;
    try {
      await this._load();
      this._unsub = await hass.connection
        .subscribeMessage<PanelEvent>((ev) => void this._onEvent(ev), { type: `${DOMAIN}/subscribe` })
        .then((u) => () => void u());
    } catch (err: any) {
      this._error = err?.message ?? String(err);
    } finally {
      this._subscribing = false;
    }
  }

  private async _load(): Promise<void> {
    const hass = this.hass;
    if (!hass) return;
    this._loading = true;
    try {
      const [plan, rooms] = await Promise.all([
        hass.callWS<{ plan: RawPlan }>({ type: `${DOMAIN}/plan/get` }),
        hass.callWS<{ rooms: RoomEntry[] }>({ type: `${DOMAIN}/rooms` }),
      ]);
      this._rooms = new Map(rooms.rooms.map((r) => [roomKey(r.floor, r.room), r]));
      this._error = undefined;
      this._plan = plan.plan;
      this._applied = undefined;
      this.requestUpdate();
    } finally {
      this._loading = false;
    }
  }

  private async _onEvent(ev: PanelEvent): Promise<void> {
    if (ev.type !== "plan_updated" && ev.type !== "rooms_updated") return;
    try {
      await this._load();
    } catch (err: any) {
      this._error = err?.message ?? String(err);
    }
  }

  /** Der aktive Schalter laut Zustand, oder null. */
  private _activeKey(): string | null {
    const states = this.hass?.states ?? {};
    for (const [key, r] of this._rooms) if (states[r.entity_id]?.state === "on") return key;
    return null;
  }

  /** Zoom dem Schalterzustand angleichen – nur, wenn sich der aktive Schalter geändert hat. */
  private _sync(): void {
    const card = this._card();
    if (!card || !this._plan || !this.hass) return;
    const active = this._activeKey();
    if (this._pending) {
      if (Date.now() < this._pending.until) {
        if (active !== this._pending.key) return;
        this._applied = active;
        this._pending = undefined;
        return;
      }
      this._pending = undefined;
    }
    if (active === this._applied) return;
    this._applied = active;
    this._suppress = true;
    try {
      if (active) {
        const [floor, ...rest] = active.split(":");
        card.showRoom(rest.join(":"), floor);
      } else card.resetView();
    } finally {
      this._suppress = false;
    }
  }

  private _onAreaTap(ev: CustomEvent<{ areaId: string; floorId: string; zoomed: boolean }>): void {
    ev.stopPropagation();
    if (this._suppress || !this.hass) return;
    const { areaId, floorId, zoomed } = ev.detail;
    const entry = this._rooms.get(roomKey(floorId, areaId));
    if (!entry) return;
    const key = zoomed ? roomKey(floorId, areaId) : null;
    this._pending = { key, until: Date.now() + PENDING_MS };
    clearTimeout(this._pendingTimer);
    this._pendingTimer = setTimeout(() => this._sync(), PENDING_MS + 50);
    void this.hass.callService("switch", zoomed ? "turn_on" : "turn_off", { entity_id: entry.entity_id });
  }

  protected render() {
    if (this._error) return html`<ha-card><div class="msg">Grundriss: ${this._error}</div></ha-card>`;
    if (!this._plan) return html`<ha-card><div class="msg">Lade …</div></ha-card>`;
    return html`<fp-ef-card @fp-area-tap=${this._onAreaTap}></fp-ef-card>`;
  }

  static styles = css`
    :host {
      display: block;
    }
    fp-ef-card {
      display: block;
    }
    .msg {
      padding: 16px;
      color: var(--secondary-text-color);
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "floorplan-panel-card": FloorplanPanelCard;
  }
  interface Window {
    customCards?: Array<Record<string, unknown>>;
  }
}
