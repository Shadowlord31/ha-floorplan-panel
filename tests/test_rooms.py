"""Tests für Raumschalter, Auto-Aus, Dienste und Erhalt der Altdaten."""

from __future__ import annotations

import copy
from datetime import timedelta
from typing import Any, Callable

import pytest

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_fire_time_changed

from custom_components.floorplan_panel.const import CONF_AUTO_OFF_MINUTES, DOMAIN, STORAGE_KEY_PLAN
from custom_components.floorplan_panel.rooms import plan_rooms
from custom_components.floorplan_panel.schema import validate_plan
from custom_components.floorplan_panel.storage import load_sample

FLOOR = "wohnung"


async def _setup(hass: HomeAssistant, hass_storage, options: dict[str, Any] | None = None, plan=None) -> MockConfigEntry:
    hass_storage[STORAGE_KEY_PLAN] = {
        "version": 1,
        "key": STORAGE_KEY_PLAN,
        "data": {"revision": 1, "plan": plan or load_sample()},
    }
    entry = MockConfigEntry(domain=DOMAIN, title="Grundriss", data={}, options=options or {})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


def _entity_id(hass: HomeAssistant, room: str, floor: str = FLOOR) -> str | None:
    return er.async_get(hass).async_get_entity_id("switch", DOMAIN, f"{floor}:{room}")


def _state(hass: HomeAssistant, room: str) -> str:
    return hass.states.get(_entity_id(hass, room)).state


async def _save(hass: HomeAssistant, mutate: Callable[[dict], None]) -> None:
    data = hass.data[DOMAIN]
    plan = copy.deepcopy(data.plan)
    mutate(plan)
    await data.async_save(validate_plan(plan), None)
    await hass.async_block_till_done()


def _areas(plan: dict) -> list[dict]:
    return plan["ef"]["floors"][0]["areas"]


async def test_one_switch_per_room_all_off(hass: HomeAssistant, hass_storage) -> None:
    await _setup(hass, hass_storage)
    assert len(hass.states.async_entity_ids("switch")) == 5
    assert hass.states.get("switch.grundriss_wohnzimmer").state == "off"
    assert hass.states.get("switch.grundriss_wohnzimmer").attributes["friendly_name"] == "Grundriss Wohnzimmer"
    assert hass.states.get("binary_sensor.grundriss_raum_aktiv").state == "off"


async def test_at_most_one_switch_on(hass: HomeAssistant, hass_storage) -> None:
    await _setup(hass, hass_storage)
    await hass.services.async_call("switch", "turn_on", {"entity_id": "switch.grundriss_wohnzimmer"}, blocking=True)
    assert hass.states.get("binary_sensor.grundriss_raum_aktiv").state == "on"
    await hass.services.async_call("switch", "turn_on", {"entity_id": _entity_id(hass, "kueche")}, blocking=True)
    assert _state(hass, "wohnzimmer") == "off"
    assert _state(hass, "kueche") == "on"
    on = [s for s in hass.states.async_all("switch") if s.state == "on"]
    assert len(on) == 1

    # Ausschalten eines nicht aktiven Raums ändert nichts
    await hass.services.async_call("switch", "turn_off", {"entity_id": "switch.grundriss_wohnzimmer"}, blocking=True)
    assert _state(hass, "kueche") == "on"
    await hass.services.async_call("switch", "turn_off", {"entity_id": _entity_id(hass, "kueche")}, blocking=True)
    assert hass.states.get("binary_sensor.grundriss_raum_aktiv").state == "off"


async def test_all_off_after_restart(hass: HomeAssistant, hass_storage) -> None:
    entry = await _setup(hass, hass_storage)
    await hass.services.async_call("switch", "turn_on", {"entity_id": "switch.grundriss_wohnzimmer"}, blocking=True)
    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert hass.states.get("switch.grundriss_wohnzimmer").state == "off"
    assert hass.states.get("binary_sensor.grundriss_raum_aktiv").state == "off"


async def test_only_own_tap_action_removes_switch(hass: HomeAssistant, hass_storage) -> None:
    plan = load_sample()
    areas = _areas(plan)
    areas[0]["tap_action"] = {"action": "toggle"}
    areas[1]["tap_action"] = {"action": "none"}
    areas[2]["hold_action"] = {"action": "more-info"}
    areas[3]["double_tap_action"] = {"action": "toggle"}
    await _setup(hass, hass_storage, plan=plan)
    assert _entity_id(hass, areas[0]["id"]) is None
    assert _entity_id(hass, areas[1]["id"]) is None
    assert _entity_id(hass, areas[2]["id"]) is not None
    assert _entity_id(hass, areas[3]["id"]) is not None
    assert _entity_id(hass, areas[4]["id"]) is not None


def test_plan_rooms_without_floors_uses_top_level_areas() -> None:
    rooms = plan_rooms({"ef": {"areas": [{"id": "a", "name": "A"}, {"id": "a"}, {"name": "ohne id"}]}})
    assert [(r.floor_id, r.room_id) for r in rooms] == [("floor_main", "a")]


async def test_rename_keeps_entity_id(hass: HomeAssistant, hass_storage) -> None:
    await _setup(hass, hass_storage)
    before = _entity_id(hass, "wohnzimmer")
    await _save(hass, lambda p: _areas(p)[0].update(name="Wohnstube"))
    assert _entity_id(hass, "wohnzimmer") == before
    assert hass.states.get(before).attributes["friendly_name"] == "Grundriss Wohnstube"


async def test_removed_room_is_removed_and_redrawn_room_gets_same_entity_id(hass: HomeAssistant, hass_storage) -> None:
    await _setup(hass, hass_storage)
    registry = er.async_get(hass)
    assert hass.states.get("switch.grundriss_wohnzimmer")
    removed: dict = {}

    def drop(plan: dict) -> None:
        removed.update(_areas(plan).pop(0))

    await _save(hass, drop)
    assert hass.states.get("switch.grundriss_wohnzimmer") is None
    assert registry.async_get("switch.grundriss_wohnzimmer") is None
    assert len(hass.states.async_entity_ids("switch")) == 4

    # gleicher Name, neue Raum-ID (neu gezeichnet) → dieselbe entity_id
    await _save(hass, lambda p: _areas(p).append({**removed, "id": "wohnzimmer_neu"}))
    assert hass.states.get("switch.grundriss_wohnzimmer") is not None
    assert _entity_id(hass, "wohnzimmer_neu") == "switch.grundriss_wohnzimmer"


async def test_active_room_removed_clears_selection(hass: HomeAssistant, hass_storage) -> None:
    await _setup(hass, hass_storage)
    await hass.services.async_call("switch", "turn_on", {"entity_id": "switch.grundriss_wohnzimmer"}, blocking=True)
    await _save(hass, lambda p: _areas(p).pop(0))
    assert hass.states.get("binary_sensor.grundriss_raum_aktiv").state == "off"


async def test_auto_off_default_five_minutes(hass: HomeAssistant, hass_storage) -> None:
    await _setup(hass, hass_storage)
    await hass.services.async_call("switch", "turn_on", {"entity_id": "switch.grundriss_wohnzimmer"}, blocking=True)
    async_fire_time_changed(hass, dt_util.utcnow() + timedelta(minutes=4, seconds=50))
    await hass.async_block_till_done()
    assert _state(hass, "wohnzimmer") == "on"
    async_fire_time_changed(hass, dt_util.utcnow() + timedelta(minutes=5, seconds=10))
    await hass.async_block_till_done()
    assert _state(hass, "wohnzimmer") == "off"
    assert hass.states.get("binary_sensor.grundriss_raum_aktiv").state == "off"


async def test_auto_off_zero_means_never(hass: HomeAssistant, hass_storage) -> None:
    await _setup(hass, hass_storage, options={CONF_AUTO_OFF_MINUTES: 0})
    await hass.services.async_call("switch", "turn_on", {"entity_id": "switch.grundriss_wohnzimmer"}, blocking=True)
    async_fire_time_changed(hass, dt_util.utcnow() + timedelta(hours=24))
    await hass.async_block_till_done()
    assert _state(hass, "wohnzimmer") == "on"


async def test_auto_off_option_change_applies_without_reload(hass: HomeAssistant, hass_storage) -> None:
    entry = await _setup(hass, hass_storage)
    await hass.services.async_call("switch", "turn_on", {"entity_id": "switch.grundriss_wohnzimmer"}, blocking=True)
    hass.config_entries.async_update_entry(entry, options={CONF_AUTO_OFF_MINUTES: 1})
    await hass.async_block_till_done()
    async_fire_time_changed(hass, dt_util.utcnow() + timedelta(minutes=1, seconds=10))
    await hass.async_block_till_done()
    assert _state(hass, "wohnzimmer") == "off"


async def test_options_flow(hass: HomeAssistant, hass_storage) -> None:
    entry = await _setup(hass, hass_storage)
    result = await hass.config_entries.options.async_init(entry.entry_id)
    assert result["type"] == "form"
    result = await hass.config_entries.options.async_configure(result["flow_id"], {CONF_AUTO_OFF_MINUTES: 12})
    assert result["type"] == "create_entry"
    assert entry.options[CONF_AUTO_OFF_MINUTES] == 12


async def test_services_set_switches(hass: HomeAssistant, hass_storage) -> None:
    await _setup(hass, hass_storage)
    await hass.services.async_call(DOMAIN, "show_room", {"room": "Küche"}, blocking=True)
    assert _state(hass, "kueche") == "on"
    await hass.services.async_call(DOMAIN, "show_room", {"room": "flur", "floor": FLOOR}, blocking=True)
    assert _state(hass, "kueche") == "off"
    assert _state(hass, "flur") == "on"
    await hass.services.async_call(DOMAIN, "reset_view", {}, blocking=True)
    assert hass.states.get("binary_sensor.grundriss_raum_aktiv").state == "off"
    with pytest.raises(ServiceValidationError):
        await hass.services.async_call(DOMAIN, "show_room", {"room": "gibt-es-nicht"}, blocking=True)


async def test_rooms_websocket(hass: HomeAssistant, hass_storage, hass_ws_client, hass_read_only_access_token) -> None:
    await _setup(hass, hass_storage)
    ws = await hass_ws_client(hass, hass_read_only_access_token)
    await ws.send_json({"id": 1, "type": f"{DOMAIN}/rooms"})
    msg = await ws.receive_json()
    assert msg["success"]
    rooms = {(r["floor"], r["room"]): r["entity_id"] for r in msg["result"]["rooms"]}
    assert rooms[(FLOOR, "wohnzimmer")] == "switch.grundriss_wohnzimmer"
    assert len(rooms) == 5


async def test_rooms_updated_event_after_reconcile(hass: HomeAssistant, hass_storage, hass_ws_client) -> None:
    await _setup(hass, hass_storage)
    ws = await hass_ws_client(hass)
    await ws.send_json({"id": 1, "type": f"{DOMAIN}/subscribe"})
    assert (await ws.receive_json())["success"]
    await _save(hass, lambda p: _areas(p).pop(0))
    types = [(await ws.receive_json())["event"]["type"] for _ in range(2)]
    assert sorted(types) == ["plan_updated", "rooms_updated"]


def test_schema_keeps_old_sidebar_data() -> None:
    plan = validate_plan(
        {
            "ef": {"floors": [{"id": "f", "areas": [{"id": "a", "cards": [{"type": "entities"}], "sidebar": [{"entity": "light.x"}]}]}]},
            "settings": {"sidebarCards": [{"type": "markdown", "content": "x"}]},
        }
    )
    assert plan["settings"]["sidebarCards"] == [{"type": "markdown", "content": "x"}]
    area = plan["ef"]["floors"][0]["areas"][0]
    assert area["cards"] == [{"type": "entities"}]
    assert area["sidebar"] == [{"entity": "light.x"}]
