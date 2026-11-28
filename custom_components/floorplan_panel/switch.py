"""Ein Schalter je Raum: an = der Raum ist im Grundriss herangezoomt."""

from __future__ import annotations

import asyncio
from typing import Any

from homeassistant.components.switch import SwitchEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_platform, entity_registry as er
from homeassistant.helpers.dispatcher import async_dispatcher_connect, async_dispatcher_send
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN, SIGNAL_EVENT
from .rooms import Room, RoomSelection, plan_rooms


def _name(room: Room) -> str:
    return f"Grundriss {room.name}"


class FloorplanRoomSwitch(SwitchEntity):
    """Raumschalter ohne eigenen Zustand: gilt, was die gemeinsame Raumauswahl sagt."""

    _attr_should_poll = False
    _attr_icon = "mdi:floor-plan"

    def __init__(self, selection: RoomSelection, room: Room) -> None:
        self._selection = selection
        self.room = room
        self._attr_unique_id = room.unique_id
        self._attr_name = _name(room)

    @property
    def is_on(self) -> bool:
        return self._selection.active == self.room.key

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {"floor_id": self.room.floor_id, "room_id": self.room.room_id, "floor": self.room.floor_name}

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(self._selection.async_add_listener(self.async_write_ha_state))

    async def async_turn_on(self, **kwargs: Any) -> None:
        self._selection.async_select(self.room.key)

    async def async_turn_off(self, **kwargs: Any) -> None:
        self._selection.async_clear(self.room.key)

    @callback
    def async_update_room(self, room: Room) -> None:
        """Übernimmt Raumname und Etagenname; die entity_id bleibt."""
        if room == self.room:
            return
        self.room = room
        self._attr_name = _name(room)
        if self.registry_entry:
            er.async_get(self.hass).async_update_entity(self.entity_id, original_name=self._attr_name)
        self.async_write_ha_state()


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback) -> None:
    """Legt die Schalter an und gleicht sie bei jeder Planänderung ab."""
    platform = entity_platform.async_get_current_platform()
    data = hass.data[DOMAIN]
    selection: RoomSelection = data.selection
    entities: dict[str, FloorplanRoomSwitch] = {}
    lock = asyncio.Lock()

    async def reconcile() -> None:
        async with lock:
            rooms = {r.unique_id: r for r in plan_rooms(data.plan)}
            registry = er.async_get(hass)

            # Zuerst entfernen, dann anlegen: ein neu gezeichneter Raum mit gleichem Namen
            # bekommt so wieder dieselbe entity_id.
            for uid in [u for u in entities if u not in rooms]:
                entity = entities.pop(uid)
                selection.async_clear(entity.room.key)
                entity_id = entity.entity_id
                await entity.async_remove()
                if registry.async_get(entity_id):
                    registry.async_remove(entity_id)
            for reg in er.async_entries_for_config_entry(registry, entry.entry_id):
                if reg.domain == "switch" and reg.unique_id not in rooms and reg.unique_id not in entities:
                    registry.async_remove(reg.entity_id)

            for uid, room in rooms.items():
                if uid in entities:
                    entities[uid].async_update_room(room)
            new = {uid: FloorplanRoomSwitch(selection, room) for uid, room in rooms.items() if uid not in entities}
            if new:
                entities.update(new)
                await platform.async_add_entities(list(new.values()))
            async_dispatcher_send(hass, SIGNAL_EVENT, {"type": "rooms_updated"})

    @callback
    def on_event(event: dict[str, Any]) -> None:
        if event.get("type") == "plan_updated":
            entry.async_create_task(hass, reconcile())

    entry.async_on_unload(async_dispatcher_connect(hass, SIGNAL_EVENT, on_event))
    await reconcile()
