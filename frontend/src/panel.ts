/**
 * Das Panel `floorplan-panel`: nur noch der Editor (nur für Administratoren, siehe `require_admin`).
 * Angezeigt wird der Grundriss von der Lovelace-Karte `custom:floorplan-panel-card`.
 */
import { defineElement } from "./define";
import { LitElement, css, html } from "lit";
import { property, state } from "lit/decorators.js";
import "./ef-adapter";
import type { HomeAssistant } from "./ha";

const DOMAIN = "floorplan_panel";

type RawPlan = Record<string, unknown>;

@defineElement("floorplan-panel")
export class FloorplanPanel extends LitElement {
  @property({ attribute: false }) hass!: HomeAssistant;
  @property({ type: Boolean, reflect: true }) narrow = false;
  @property({ attribute: false }) panel?: { config?: { version?: string } };

  @state() private _plan?: RawPlan;
  @state() private _revision = 0;
  @state() private _error?: string;

  private _loading = false;

  protected willUpdate(): void {
    if (this.hass && !this._plan && !this._loading && !this._error) void this._load();
  }

  private async _load(): Promise<void> {
    this._loading = true;
    try {
      const res = await this.hass.callWS<{ plan: RawPlan; revision: number }>({ type: `${DOMAIN}/plan/get` });
      this._plan = res.plan;
      this._revision = res.revision;
    } catch (err: any) {
      this._error = err?.message ?? String(err);
    } finally {
      this._loading = false;
    }
  }

  /** Öffnet/schließt die HA-Seitenleiste (auf schmalen Bildschirmen). */
  private _toggleMenu(): void {
    this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: true, composed: true }));
  }

  private _onEfSaved(ev: CustomEvent<{ plan: RawPlan; revision: number }>): void {
    this._plan = ev.detail.plan;
    this._revision = ev.detail.revision;
  }

  protected render() {
    return html`
      <div class="toolbar">
        ${this.narrow
          ? html`<button class="icon-btn" title="Menü" @click=${this._toggleMenu}><ha-icon icon="mdi:menu"></ha-icon></button>`
          : html`<span class="spacer"></span>`}
        <div class="main-title">Grundriss bearbeiten</div>
      </div>
      ${!this.hass?.user?.is_admin
        ? html`<div class="message">Der Grundriss-Editor ist nur für Administratoren.</div>`
        : this._error
        ? html`<div class="message error">Grundriss konnte nicht geladen werden: ${this._error}</div>`
        : !this._plan
        ? html`<div class="message">Lade …</div>`
        : html`<fp-ef-host
            .hass=${this.hass}
            .plan=${this._plan}
            .revision=${this._revision}
            @ef-saved=${this._onEfSaved}
          ></fp-ef-host>`}
    `;
  }

  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      /* HA gibt dem Panel-Container keine Höhe vor: volle Fensterhöhe (dvh: mobile Adressleiste) */
      height: 100vh;
      height: 100dvh;
      background: var(--primary-background-color);
      color: var(--primary-text-color);
      font-family: var(--paper-font-body1_-_font-family, Roboto, sans-serif);
    }
    .toolbar {
      display: flex;
      align-items: center;
      gap: 8px;
      height: var(--header-height, 56px);
      padding: 0 12px 0 4px;
      box-sizing: border-box;
      background: var(--app-header-background-color, var(--primary-color));
      color: var(--app-header-text-color, #fff);
      border-bottom: var(--app-header-border-bottom, none);
      flex: none;
    }
    .spacer {
      width: 8px;
    }
    fp-ef-host {
      flex: 1;
      min-height: 0;
    }
    .main-title {
      flex: 1;
      font-size: 20px;
      margin-left: 8px;
    }
    button {
      font: inherit;
    }
    .icon-btn {
      border: none;
      background: none;
      color: inherit;
      cursor: pointer;
      padding: 8px;
      border-radius: 50%;
      line-height: 0;
    }
    .icon-btn:hover {
      background: rgba(255, 255, 255, 0.15);
    }
    .message {
      margin: auto;
      text-align: center;
      color: var(--secondary-text-color);
      padding: 24px;
    }
    .message.error {
      color: var(--error-color, #db4437);
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "floorplan-panel": FloorplanPanel;
  }
}
