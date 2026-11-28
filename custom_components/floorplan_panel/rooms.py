"""Räume aus dem Grundriss und die gemeinsame Raumauswahl (höchstens ein Raum aktiv)."""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from datetime import timedelta
from typing import Any

from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers.event import async_call_later

RoomKey = tuple[str, str]


@dataclass(frozen=True)
class Room:
    """Ein Raum mit Schalter."""

    floor_id: str
    room_id: str
    name: str
    floor_name: str

    @property
    def key(self) -> RoomKey:
        return (self.floor_id, self.room_id)

    @property
    def unique_id(self) -> str:
        return f"{self.floor_id}:{self.room_id}"


def _floors(ef: dict[str, Any]) -> list[dict[str, Any]]:
    """Spiegelt getFloors() der Karte: Etagen oder eine einzelne Etage aus ef.areas."""
    floors = ef.get("floors")
    if isinstance(floors, list) and floors:
        out: list[dict[str, Any]] = []
        seen: set[str] = set()
        for i, floor in enumerate(f if isinstance(f, dict) else {} for f in floors):
            fid = str(floor.get("id") or f"floor_{i + 1}")
            while fid in seen:
                fid = f"{fid}_{i + 1}"
            seen.add(fid)
            out.append({**floor, "id": fid})
        return out
    return [{"id": "floor_main", "name": "Floor 1", "areas": ef.get("areas")}]


def plan_rooms(plan: dict[str, Any]) -> list[Room]:
    """Alle Räume, die einen Schalter bekommen.

    Räume mit eigener tap_action (auch "none") zoomen nicht beim Tippen und haben keinen.
    hold_action und double_tap_action ändern daran nichts: der Tipp zoomt weiterhin.
    """
    ef = plan.get("ef")
    if not isinstance(ef, dict):
        return []
    rooms: list[Room] = []
    for floor in _floors(ef):
        areas = floor.get("areas")
        if not isinstance(areas, list):
            continue
        seen: set[str] = set()
        for area in areas:
            if not isinstance(area, dict) or not area.get("id") or area.get("tap_action"):
                continue
            rid = str(area["id"])
            if rid in seen:
                continue
            seen.add(rid)
            rooms.append(Room(floor["id"], rid, str(area.get("name") or rid), str(floor.get("name") or floor["id"])))
    return rooms


def find_room(rooms: list[Room], room: str, floor: str | None = None) -> Room | None:
    """Sucht einen Raum per ID oder Name (wie showRoom der Karte)."""
    needle = room.lower()
    for r in rooms:
        if floor and r.floor_id != floor:
            continue
        if r.room_id == room or r.name.lower() == needle:
            return r
    return None


class RoomSelection:
    """Hält den aktiven Raum. Nach einem Neustart ist keiner aktiv."""

    def __init__(self, hass: HomeAssistant, auto_off_minutes: int) -> None:
        self.hass = hass
        self.auto_off_minutes = auto_off_minutes
        self.active: RoomKey | None = None
        self._listeners: list[Callable[[], None]] = []
        self._timer: CALLBACK_TYPE | None = None

    @callback
    def async_add_listener(self, listener: Callable[[], None]) -> CALLBACK_TYPE:
        self._listeners.append(listener)

        @callback
        def remove() -> None:
            self._listeners.remove(listener)

        return remove

    @callback
    def async_select(self, key: RoomKey) -> None:
        """Wählt einen Raum; ein schon aktiver Raum startet nur den Auto-Aus neu."""
        changed = self.active != key
        self.active = key
        self._arm()
        if changed:
            self._notify()

    @callback
    def async_clear(self, key: RoomKey | None = None) -> None:
        """Wählt ab; mit key nur, wenn genau dieser Raum aktiv ist."""
        if self.active is None or (key is not None and self.active != key):
            return
        self.active = None
        self._cancel()
        self._notify()

    @callback
    def async_set_auto_off(self, minutes: int) -> None:
        self.auto_off_minutes = minutes
        if self.active is not None:
            self._arm()

    @callback
    def async_shutdown(self) -> None:
        self._cancel()
        self._listeners.clear()

    def _notify(self) -> None:
        for listener in list(self._listeners):
            listener()

    def _cancel(self) -> None:
        if self._timer:
            self._timer()
            self._timer = None

    def _arm(self) -> None:
        self._cancel()
        if self.auto_off_minutes > 0:
            self._timer = async_call_later(self.hass, timedelta(minutes=self.auto_off_minutes), self._expired)

    @callback
    def _expired(self, _now: Any) -> None:
        self._timer = None
        self.async_clear()
