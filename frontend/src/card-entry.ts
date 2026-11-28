// Einstieg des Karten-Bundles `floorplan-card.js`: Karte `floorplan-panel-card` samt fp-ef-card, ohne Editor.
import "./panel-card";

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "floorplan-panel-card")) {
  window.customCards.push({
    type: "floorplan-panel-card",
    name: "Floorplan Panel",
    description: "Grundriss aus der Integration Floorplan Panel; Räume lassen sich über Schalter steuern.",
    preview: false,
  });
}
