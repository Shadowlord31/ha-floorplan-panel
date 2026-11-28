/**
 * Adapter zwischen dem Panel und dem easy-floorplan-Port (`./ef`):
 * - die Karten-Konfiguration liegt unverändert unter `plan.ef` (Speicherung in storage.py),
 * - Änderungen des Editors (`config-changed`) gehen per WebSocket an `floorplan_panel/plan/save`
 *   statt in eine Lovelace-Ansicht,
 * - der Host stellt `_params.saveCardConfig` bereit, damit der "Apply"-Knopf des Editors
 *   (editor-save.ts) ohne Änderung funktioniert,
 * - Export und Import des ganzen Plans (JSON-Datei) liegen in der Werkzeugleiste über dem Editor.
 *
 * Das Panel ist nur der Editor; angezeigt wird der Grundriss von der Lovelace-Karte
 * `custom:floorplan-panel-card`. Altdaten (`area.cards`, `settings.sidebarCards`) bleiben unangetastet.
 */
import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { defineElement } from "./define";
import "./ef/editor";
import type { HomeAssistant } from "./ha";
import { parseEfImport, type EfImport } from "./ef-import";
import { baueExport, parseExport } from "./core/plan-export";

const DOMAIN = "floorplan_panel";
const SAVE_DELAY_MS = 800;
export const EF_TYPE = "custom:fp-ef-card";

type EfConfig = Record<string, unknown>;
type RawPlan = Record<string, unknown> & { ef?: EfConfig };

interface CardLike extends HTMLElement {
  setConfig(config: EfConfig): void;
}

export function efConfigOf(plan: RawPlan | undefined): EfConfig {
  return plan?.ef ? (structuredClone(plan.ef) as EfConfig) : { type: EF_TYPE };
}

@defineElement("fp-ef-host")
export class EfHost extends LitElement {
  @property({ attribute: false }) hass!: HomeAssistant;
  @property({ attribute: false }) plan?: RawPlan;
  @property({ type: Number }) revision = 0;

  @state() private _status: "" | "saving" | "saved" | "error" = "";
  @state() private _error = "";
  @state() private _started = false;
  @state() private _importText = "";
  @state() private _importError = "";

  private _pending?: EfConfig;
  private _timer?: ReturnType<typeof setTimeout>;
  private _saving = false;
  private _plan?: RawPlan;
  private _rev = 0;
  private _loadedEl?: Element;

  // Aussehen eines hui-dialog-edit-card für editor-save.ts
  get _params() {
    return { saveCardConfig: (config: unknown) => this._saveNow(config as EfConfig), isNew: false };
  }
  get _cardConfig(): unknown {
    return this._pending ?? this._plan?.ef;
  }

  protected willUpdate(changed: PropertyValues): void {
    if (changed.has("plan") || changed.has("revision")) {
      this._plan = this.plan;
      this._rev = this.revision;
    }
  }

  protected updated(): void {
    const el = this.renderRoot.querySelector<CardLike>("fp-ef-editor");
    if (!el) return;
    (el as unknown as { hass: HomeAssistant }).hass = this.hass;
    // Konfiguration nur beim ersten Anzeigen setzen, nach dem Speichern nie (der Editor hält den Entwurf)
    if (this._loadedEl !== el) {
      this._loadedEl = el;
      el.setConfig(efConfigOf(this.plan));
    }
  }

  connectedCallback(): void {
    super.connectedCallback();
    void (window as unknown as { loadCardHelpers?: () => Promise<unknown> }).loadCardHelpers?.();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this._pending) void this._flush();
  }

  private _onConfigChanged = (ev: Event): void => {
    const config = (ev as CustomEvent<{ config: EfConfig }>).detail?.config;
    if (!config) return;
    ev.stopPropagation();
    this._pending = config;
    clearTimeout(this._timer);
    this._timer = setTimeout(() => void this._flush(), SAVE_DELAY_MS);
  };

  private async _flush(): Promise<void> {
    clearTimeout(this._timer);
    if (!this._pending || this._saving) {
      if (this._pending) this._timer = setTimeout(() => void this._flush(), SAVE_DELAY_MS);
      return;
    }
    const config = this._pending;
    this._pending = undefined;
    await this._saveNow(config);
  }

  private _announce(res: { plan: RawPlan; revision: number }): void {
    this._plan = res.plan;
    this._rev = res.revision;
    this.dispatchEvent(
      new CustomEvent("ef-saved", { detail: { plan: res.plan, revision: res.revision }, bubbles: true, composed: true })
    );
  }

  private async _saveNow(config: EfConfig): Promise<void> {
    this._saving = true;
    this._status = "saving";
    this._error = "";
    try {
      const res = await this.hass.callWS<{ plan: RawPlan; revision: number }>({
        type: `${DOMAIN}/plan/save`,
        // Alles außer `ef` (z. B. settings.sidebarCards) bleibt, wie es ist
        plan: { ...(this._plan ?? {}), ef: config },
        revision: this._rev,
      });
      this._status = "saved";
      this._announce(res);
    } catch (err: any) {
      this._status = "error";
      this._error = err?.code === "conflict" ? "Der Grundriss wurde inzwischen woanders geändert – bitte neu laden." : err?.message ?? String(err);
      throw err;
    } finally {
      this._saving = false;
    }
  }

  private async _loadSample(): Promise<void> {
    try {
      const res = await this.hass.callWS<{ plan: RawPlan; revision: number }>({ type: `${DOMAIN}/plan/load_sample` });
      this._announce(res);
      this._started = true;
    } catch (err: any) {
      this._status = "error";
      this._error = err?.message ?? String(err);
    }
  }

  private _dialog(): HTMLDialogElement | null {
    return this.renderRoot.querySelector<HTMLDialogElement>("dialog.import");
  }

  private _openImport = (): void => {
    this._importText = "";
    this._importError = "";
    this._dialog()?.showModal();
  };

  private async _onImportFile(ev: Event): Promise<void> {
    const file = (ev.target as HTMLInputElement).files?.[0];
    if (file) this._importText = await file.text();
  }

  private _applyImport(): void {
    let res: EfImport;
    try {
      res = parseEfImport(this._importText);
    } catch (err: any) {
      this._importError = err.message;
      return;
    }
    const editor = this.renderRoot.querySelector<CardLike>("fp-ef-editor");
    editor?.setConfig(res.config);
    // Nur ein Entwurf: gespeichert wird erst mit „Apply“ oder „Fertig“.
    this._pending = res.config;
    this._dialog()?.close();
  }

  private _exportPlan = async (): Promise<void> => {
    try {
      if (this._pending) await this._flush();
      const doc = await baueExport((this._plan ?? this.plan ?? {}) as Record<string, unknown>);
      const url = URL.createObjectURL(new Blob([JSON.stringify(doc, null, 2)], { type: "application/json" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = `grundriss-export-${doc.erstellt.slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
    } catch (err: any) {
      this._status = "error";
      this._error = err?.message ?? String(err);
    }
  };

  private _importPlanFile = async (ev: Event): Promise<void> => {
    const input = ev.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    try {
      const doc = parseExport(await file.text(), file.size);
      if (!confirm("Den aktuellen Grundriss durch den Inhalt der Datei ersetzen?")) return;
      clearTimeout(this._timer);
      this._pending = undefined;
      const res = await this.hass.callWS<{ plan: RawPlan; revision: number }>({
        type: `${DOMAIN}/plan/save`,
        plan: doc.plan,
        revision: this._rev,
      });
      this._status = "saved";
      this._announce(res);
      // Der Editor hält einen Entwurf: mit dem importierten Plan neu füllen
      this.renderRoot.querySelector<CardLike>("fp-ef-editor")?.setConfig(efConfigOf(res.plan));
      this._started = true;
    } catch (err: any) {
      this._status = "error";
      this._error = err?.message ?? String(err);
    }
  };

  private async _done(): Promise<void> {
    if (!this._pending) return;
    try {
      await this._flush();
    } catch {
      /* Fehler steht im Editor */
    }
  }

  private _renderTools() {
    return html`<div class="tools">
      <button title="Plan als JSON-Datei exportieren" @click=${this._exportPlan}>
        <ha-icon icon="mdi:export"></ha-icon>Plan exportieren
      </button>
      <label class="btn" title="Plan aus einer Exportdatei importieren">
        <ha-icon icon="mdi:import"></ha-icon>Plan importieren
        <input type="file" accept="application/json,.json" hidden @change=${this._importPlanFile} />
      </label>
    </div>`;
  }

  protected render() {
    if (!this._started && !this.plan?.ef) {
      return html`${this._renderTools()}<div class="empty">
        <ha-icon icon="mdi:floor-plan"></ha-icon>
        <p>Noch kein Grundriss gezeichnet.</p>
        ${this._status === "error" ? html`<p class="err">${this._error}</p>` : nothing}
        <div class="row">
          <button class="primary" @click=${() => (this._started = true)}>Editor öffnen</button>
          <button @click=${this._loadSample}>Beispiel-Grundriss laden</button>
        </div>
      </div>`;
    }
    return html`
      ${this._renderTools()}
      <fp-ef-editor
        .panelMode=${true}
        .panelError=${this._status === "error" ? this._error : ""}
        @config-changed=${this._onConfigChanged}
        @ef-done=${this._done}
        @ef-import-request=${this._openImport}
      ></fp-ef-editor>
      <dialog class="import">
        <h3>easy-floorplan-Konfiguration importieren</h3>
        <p>
          YAML oder JSON einer bestehenden <code>custom:easy-floorplan-card</code> einfügen oder als Datei wählen.
          Das Ergebnis ersetzt den aktuellen Entwurf im Editor und wird erst mit „Apply“ oder „Fertig“ gespeichert.
          Die alte Karte wird nicht verändert.
        </p>
        <input type="file" accept=".yaml,.yml,.json,.txt" @change=${this._onImportFile} />
        <textarea
          rows="12"
          placeholder="type: custom:easy-floorplan-card …"
          .value=${this._importText}
          @input=${(e: Event) => (this._importText = (e.target as HTMLTextAreaElement).value)}
        ></textarea>
        ${this._importError ? html`<div class="err">${this._importError}</div>` : nothing}
        <div class="row">
          <button @click=${() => this._dialog()?.close()}>Abbrechen</button>
          <button class="primary" ?disabled=${!this._importText.trim()} @click=${this._applyImport}>Als Entwurf laden</button>
        </div>
      </dialog>
    `;
  }

  static styles = css`
    :host {
      position: relative;
      display: flex;
      flex-direction: column;
      min-height: 0;
    }
    .tools {
      flex: none;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      padding: 8px 12px;
      border-bottom: 1px solid var(--divider-color);
    }
    .tools button,
    .tools .btn {
      display: flex;
      align-items: center;
      gap: 8px;
      font: inherit;
      font-size: 12px;
      padding: 4px 10px;
      border: 1px solid var(--divider-color);
      border-radius: 12px;
      background: none;
      color: var(--secondary-text-color);
      cursor: pointer;
    }
    fp-ef-editor {
      flex: 1;
      display: block;
      min-height: 0;
      overflow: hidden;
    }
    dialog.import {
      width: min(640px, 92vw);
      border: 1px solid var(--divider-color);
      border-radius: 12px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
    }
    dialog.import textarea {
      width: 100%;
      box-sizing: border-box;
      font: 12px monospace;
      margin-top: 8px;
    }
    dialog.import .row {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      margin-top: 8px;
    }
    dialog.import button {
      font: inherit;
      border: 1px solid var(--primary-color);
      background: transparent;
      color: var(--primary-color);
      border-radius: 16px;
      padding: 4px 16px;
      cursor: pointer;
    }
    dialog.import button.primary {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    dialog.import button:disabled {
      opacity: 0.5;
    }
    dialog.import .err {
      color: var(--error-color, #db4437);
      margin-top: 8px;
    }
    .empty {
      margin: auto;
      text-align: center;
      color: var(--secondary-text-color);
      padding: 24px;
    }
    .empty ha-icon {
      --mdc-icon-size: 64px;
      opacity: 0.5;
    }
    .empty .err {
      color: var(--error-color, #db4437);
    }
    .empty .row {
      display: flex;
      gap: 8px;
      justify-content: center;
      flex-wrap: wrap;
    }
    .empty button {
      font: inherit;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color);
      color: var(--primary-text-color);
      border-radius: 18px;
      padding: 8px 16px;
      cursor: pointer;
    }
    .empty button.primary {
      background: var(--primary-color);
      border-color: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "fp-ef-host": EfHost;
  }
}
