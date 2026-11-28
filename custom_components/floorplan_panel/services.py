"""Dienste für Automationen: Raum wählen, Auswahl zurücksetzen. Beide setzen die Raumschalter."""

from __future__ import annotations

import voluptuous as vol

from homeassistant.core import HomeAssistant, ServiceCall, callback
from homeassistant.exceptions import ServiceValidationError

from .const import DOMAIN
from .rooms import find_room, plan_rooms

SERVICE_SHOW_ROOM = "show_room"
SERVICE_RESET_VIEW = "reset_view"

SHOW_ROOM_SCHEMA = vol.Schema({vol.Required("room"): str, vol.Optional("floor"): str})


@callback
def async_register_services(hass: HomeAssistant) -> None:
    """Registriert die Dienste (idempotent)."""

    @callback
    def show_room(call: ServiceCall) -> None:
        data = hass.data.get(DOMAIN)
        if data is None:
            raise ServiceValidationError("Floorplan Panel ist nicht geladen")
        room = find_room(plan_rooms(data.plan), call.data["room"], call.data.get("floor"))
        if room is None:
            raise ServiceValidationError(f"Raum nicht gefunden: {call.data['room']}")
        data.selection.async_select(room.key)

    @callback
    def reset_view(call: ServiceCall) -> None:
        if (data := hass.data.get(DOMAIN)) is not None:
            data.selection.async_clear()

    if not hass.services.has_service(DOMAIN, SERVICE_SHOW_ROOM):
        hass.services.async_register(DOMAIN, SERVICE_SHOW_ROOM, show_room, schema=SHOW_ROOM_SCHEMA)
    if not hass.services.has_service(DOMAIN, SERVICE_RESET_VIEW):
        hass.services.async_register(DOMAIN, SERVICE_RESET_VIEW, reset_view)


@callback
def async_remove_services(hass: HomeAssistant) -> None:
    """Entfernt die Dienste beim Entladen."""
    for service in (SERVICE_SHOW_ROOM, SERVICE_RESET_VIEW):
        hass.services.async_remove(DOMAIN, service)
