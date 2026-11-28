"""binary_sensor.grundriss_raum_aktiv: an, sobald ein Raum gewählt ist."""

from __future__ import annotations

from typing import Any

from homeassistant.components.binary_sensor import BinarySensorEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN
from .rooms import plan_rooms


class FloorplanRoomActive(BinarySensorEntity):
    _attr_should_poll = False
    _attr_unique_id = "room_active"
    _attr_name = "Grundriss Raum aktiv"
    _attr_icon = "mdi:floor-plan"

    def __init__(self, data: Any) -> None:
        self._data = data

    @property
    def is_on(self) -> bool:
        return self._data.selection.active is not None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        key = self._data.selection.active
        room = next((r for r in plan_rooms(self._data.plan) if r.key == key), None) if key else None
        return {"floor_id": room.floor_id if room else None, "room_id": room.room_id if room else None}

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(self._data.selection.async_add_listener(self.async_write_ha_state))


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    async_add_entities([FloorplanRoomActive(hass.data[DOMAIN])])
