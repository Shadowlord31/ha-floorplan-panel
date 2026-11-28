/**
 * Schmale Typen für das `hass`-Objekt, das HA jedem Panel übergibt, und Helfer
 * für Zustände und Bedienung.
 */

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
  last_changed: string;
}

export interface HassEntityRegistryDisplayEntry {
  entity_id: string;
  area_id?: string;
  device_id?: string;
  hidden?: boolean;
}

export interface HassArea {
  area_id: string;
  name: string;
  floor_id?: string | null;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  entities?: Record<string, HassEntityRegistryDisplayEntry>;
  areas?: Record<string, HassArea>;
  user?: { is_admin: boolean; name: string };
  language?: string;
  themes?: { darkMode?: boolean };
  callService(domain: string, service: string, data?: Record<string, unknown>): Promise<unknown>;
  callWS<T>(msg: Record<string, unknown>): Promise<T>;
  connection: {
    subscribeMessage<T>(callback: (msg: T) => void, msg: Record<string, unknown>): Promise<() => Promise<void>>;
  };
  formatEntityState?(stateObj: HassEntity, state?: string): string;
}

