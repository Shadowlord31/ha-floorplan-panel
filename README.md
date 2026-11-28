# Floorplan Panel für Home Assistant

Eigene Home-Assistant-Integration, die einen **2D-Grundriss** der Wohnung als **Lovelace-Karte**
(`custom:floorplan-panel-card`) anzeigt. Gezeichnet wird er im **Editor-Panel** (nur Administratoren).

Der Grundriss wird vom Quellcode-Port von
[easy-floorplan](https://github.com/Vombato/easy-floorplan) gezeichnet und bearbeitet
(Wände, Türen, Fenster mit bis zu 4 Flügeln und Anschlag je Flügel, Rollos, Räume,
Geräte-Icons, Möbelsymbole, Lichtschein, mehrere Etagen, Zoom auf den Raum). Ergänzt um:

- **Ein Schalter je Raum** (`switch.grundriss_<raum>`): ein Tipp auf den Raum schaltet ihn ein und zoomt, ein erneuter Tipp schaltet aus. Mit den Schaltern und normalen HA-Karten samt Sichtbarkeitsbedingungen bauen Sie die Seitenleiste selbst.
- `binary_sensor.grundriss_raum_aktiv`: an, solange ein Raum gewählt ist.
- Raumarten (Zimmer, Balkon, Flur, Treppenhaus, Bad, eigene Bezeichnung).
- Editor im Panel (nur Administratoren) mit Export und Import des ganzen Plans.
- Einmaliger **Import** einer bestehenden `custom:easy-floorplan-card`-Konfiguration (YAML/JSON) als Entwurf.
- Speicherung in `.storage/floorplan_panel.plan` (mit Revisionen und Verlauf in
  `.storage/floorplan_panel.history`).

Struktur und Backend orientieren sich an
[Haus3d-HomeAssistant](https://github.com/tollzockt/Haus3d-HomeAssistant), Optik, Datenmodell
und Zoom-Logik von [easy-floorplan](https://github.com/Vombato/easy-floorplan) – siehe
[NOTICE.md](NOTICE.md).

## Installation

Voraussetzung: Home Assistant 2024.7 oder neuer.

### Über HACS (empfohlen)

1. In Home Assistant **HACS** öffnen → Menü (drei Punkte oben rechts) → **Benutzerdefinierte Repositories**.
2. Repository `https://github.com/Shadowlord31/ha-floorplan-panel` eintragen, Typ **Integration**, hinzufügen.
3. **Floorplan Panel** in HACS suchen und **Herunterladen** (neueste Version).
4. Home Assistant **neu starten** (*Einstellungen → System → Neu starten*).
5. *Einstellungen → Geräte & Dienste → Integration hinzufügen → Floorplan Panel* wählen und bestätigen.
6. In der Seitenleiste erscheint der Editor **Grundriss** (nur für Administratoren). Die Karte `floorplan-panel-card` wird automatisch geladen.

### Manuell

1. Den Ordner `custom_components/floorplan_panel` aus diesem Repository nach
   `config/custom_components/floorplan_panel` kopieren.
2. Home Assistant neu starten.
3. Integration wie oben unter Punkt 5 hinzufügen.

### Aktualisieren

In HACS die neue Version herunterladen, Home Assistant **neu starten** und die Seite im
Browser hart neu laden (Strg+F5), damit das neue Panel geladen wird. Der gespeicherte
Grundriss bleibt erhalten.

### Erste Schritte

- Ist noch nichts gezeichnet, bietet das Panel an, den **Editor** zu öffnen oder einen
  **Beispiel-Grundriss** zu laden (frei erfunden, zum Ausprobieren).
- Im Editor zeichnen und Entitäten zuordnen; „Import“ übernimmt die Konfiguration einer vorhandenen easy-floorplan-Karte als Entwurf. Über der Zeichenfläche liegen **Plan exportieren** und **Plan importieren** (ganzer Plan als JSON-Datei).
- Die Karte im Dashboard hinzufügen (YAML, ein Eintrag genügt):

  ```yaml
  type: custom:floorplan-panel-card
  ```

  Die Karte lädt den Plan selbst und aktualisiert sich nach jedem Speichern im Editor. Sie ist für **ein** Dashboard gedacht: der gewählte Raum ist ein globaler Zustand.
- **Raum-Schalter:** Jeder Raum ohne eigene `tap_action` bekommt `switch.grundriss_<raum>` (Name „Grundriss <Raumname>“). Räume mit eigener `tap_action` (auch `none`) bekommen keinen; `hold_action`/`double_tap_action` allein ändern das nicht. Es ist höchstens ein Schalter an; nach einem Neustart sind alle aus. Schalten per Automation oder Dienst zoomt die Karte ebenfalls. Die `entity_id` bleibt beim Umbenennen eines Raums gleich; ein gelöschter und neu gezeichneter Raum mit gleichem Namen bekommt wieder dieselbe.
- **Seitenleiste selbst bauen:** Zum Beispiel eine `conditional`-Karte oder die Sichtbarkeit einer Karte mit Bedingung „Entität ist an“ auf `switch.grundriss_kueche`, und `binary_sensor.grundriss_raum_aktiv` für die Übersicht.
- **Auto-Aus:** *Einstellungen → Geräte & Dienste → Floorplan Panel → Konfigurieren*: Minuten bis der Raum von selbst abgewählt wird (Standard 5, `0` = nie).
- Die Belegungsfarbe eines Raums (`area.entity`) funktioniert unverändert.
- Altdaten der früheren Seitenleiste (`area.cards`, `settings.sidebarCards`) werden nicht mehr angezeigt, aber beim Speichern nicht gelöscht.
- Der Plan wird in `.storage/floorplan_panel.plan` gespeichert und ist Teil Ihres
  Home-Assistant-Backups.
- Grundrisse im früheren eigenen Format (bis v0.19) werden seit v0.20.0 nicht mehr gelesen; sie erscheinen als
  leerer Grundriss. Über den Import (oder aus dem Verlauf der Konfiguration) lässt sich neu aufbauen.
- **Hinweis zu v0.27:** Die Seitenleiste des Panels und der Kiosk-Modus sind entfallen. Nach dem Update Home Assistant neu starten.

## Dienste

| Dienst | Wirkung |
| --- | --- |
| `floorplan_panel.show_room` | Schaltet den Raum-Schalter ein (`room`: ID oder Name, optional `floor`); die Karte zoomt darauf. Unbekannter Raum: Fehlermeldung |
| `floorplan_panel.reset_view` | Schaltet den gewählten Raum aus; die Karte zoomt zurück auf die ganze Etage |

## Entwicklung

Das Frontend liegt als TypeScript/Lit-Quelltext in `frontend/` und wird nach
`custom_components/floorplan_panel/frontend/floorplan-panel.js` (Editor-Panel) und `floorplan-card.js` (Karte) gebaut (die gebaute Datei ist
eingecheckt, damit HACS sie direkt ausliefern kann):

```bash
cd frontend
npm install
npm run build      # beide Bundles (Panel und Karte)
npm run watch      # beim Entwickeln
npm test           # Unit-Tests
```

Backend-Tests (Python 3.14):

```bash
pip install -r requirements_test.txt
pytest -q
```

Datenmodell: siehe [docs/datenmodell.md](docs/datenmodell.md).
