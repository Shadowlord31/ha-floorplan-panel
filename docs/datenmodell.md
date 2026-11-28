# Datenmodell

Gespeichert in `.storage/floorplan_panel.plan` als `{ "revision": n, "plan": { … } }`.
Jedes Speichern legt den vorherigen Stand in `.storage/floorplan_panel.history` ab
(höchstens 20 Stände). Serverseitig geprüft wird in `custom_components/floorplan_panel/schema.py`
nur grob; die Struktur der Karten-Konfiguration kennt das Frontend (`frontend/src/ef/types.ts`).

```jsonc
{
  "version": 1,
  "ef": {                       // unveränderte Karten-Konfiguration des easy-floorplan-Ports, höchstens 2 MB
    "type": "custom:fp-ef-card",
    "width": 1000, "height": 700,
    "floors": [{ "id": "wohnung", "name": "Wohnung", "walls": [], "openings": [], "areas": [], "items": [] }]
  },
  "settings": { "wallThickness": 12, "grid": 10, "sidebarCards": [ { "type": "entities", "entities": ["light.x"] } ] }
}
```

Fehlt `ef`, ist der Grundriss leer: das Panel bietet Editor und Beispiel-Grundriss an. Felder des früheren
eigenen Formats (`canvas`, `floors`, `furniture`, `settings.templates`) werden seit v0.20.0 beim Laden und Speichern verworfen.

## WebSocket-API

| Befehl | Recht | Zweck |
| --- | --- | --- |
| `floorplan_panel/plan/get` | alle | Plan + Revision |
| `floorplan_panel/plan/save` | Admin | Speichern (`revision` erkennt Konflikte) |
| `floorplan_panel/plan/load_sample` | Admin | Beispiel-Grundriss laden |
| `floorplan_panel/history/list` / `restore` | Admin | Verlauf |
| `floorplan_panel/subscribe` | alle | Ereignisse: `plan_updated`, `rooms_updated` |
| `floorplan_panel/rooms` | alle | Räume mit Schalter: `[{floor, room, entity_id}]` |

## Karten-Konfiguration (`plan.ef`)

Das Format ist das von easy-floorplan (siehe `NOTICE.md`). Eigene Ergänzungen, jeweils mit `floorplan-panel` im Quelltext markiert:

- Räume: `type` (`room`, `balcony`, `hallway`, `staircase`, `bathroom`, `custom`) und `typeLabel` bei `custom`; Balkone werden gestrichelt gezeichnet. Rechteck-Werkzeug im Raum-Modus des Editors.
- Öffnungen mit bis zu vier Flügeln: `sash` (`single`, `double`, `triple`, `quad`), Sensoren in `entity` (Flügel 1), `secondaryEntity` (2) und `extraEntities` (3, 4). Anschlag je Flügel in `leafHinges` (`left`/`right`/`""`; Standard: alle links, der letzte rechts). Ein Flügel ohne Sensor folgt Flügel 1.
- Panel-Modus des Editors (füllt den Panel-Bereich, „Fertig“ speichert) und einmaliger Import einer vorhandenen `custom:easy-floorplan-card` (YAML/JSON, auch als Dashboard-Ausschnitt): `type` wird auf `custom:fp-ef-card` gesetzt, der Rest 1:1 übernommen. Ergebnis ist nur ein Entwurf; gespeichert wird erst mit „Apply“/„Fertig“.

## Altdaten

`area.cards`, `area.sidebar` und `settings.sidebarCards` stammen von der früheren Seitenleiste. Sie werden nicht mehr angezeigt und nicht mehr bearbeitet, aber beim Speichern erhalten (das Schema deklariert sie weiterhin).

## Raum-Schalter

Je Raum ohne eigene `tap_action` ein `switch` mit der `unique_id` `<Etagen-ID>:<Raum-ID>` (Etagen-IDs wie in `getFloors`: fehlend `floor_<n>`, doppelt `<id>_<n>`; ohne Etagen `floor_main`). Der Anzeigename „Grundriss <Raumname>“ folgt dem Raum. Beim Abgleich nach `plan_updated` werden zuerst weggefallene Schalter samt Registry-Eintrag entfernt, dann neue angelegt. Danach sendet die Integration `rooms_updated`.
