"""Config Flow für Floorplan Panel: eine Instanz, Option für das automatische Ausschalten."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.config_entries import ConfigEntry, ConfigFlow, ConfigFlowResult, OptionsFlow
from homeassistant.core import callback
from homeassistant.helpers import selector

from .const import (
    CONF_AUTO_OFF_MINUTES,
    DEFAULT_AUTO_OFF_MINUTES,
    DOMAIN,
    MAX_AUTO_OFF_MINUTES,
    PANEL_TITLE,
)


class FloorplanPanelConfigFlow(ConfigFlow, domain=DOMAIN):
    """Legt den einzigen Eintrag an; alles Weitere passiert im Panel-Editor."""

    VERSION = 1

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        return FloorplanPanelOptionsFlow()

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Bestätigung ohne Eingabefelder."""
        if self._async_current_entries():
            return self.async_abort(reason="single_instance_allowed")
        if user_input is not None:
            return self.async_create_entry(title=PANEL_TITLE, data={})
        return self.async_show_form(step_id="user")


class FloorplanPanelOptionsFlow(OptionsFlow):
    """Auto-Aus: nach wie vielen Minuten der gewählte Raum abgewählt wird (0 = nie)."""

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if user_input is not None:
            return self.async_create_entry(data={CONF_AUTO_OFF_MINUTES: int(user_input[CONF_AUTO_OFF_MINUTES])})
        current = self.config_entry.options.get(CONF_AUTO_OFF_MINUTES, DEFAULT_AUTO_OFF_MINUTES)
        schema = vol.Schema(
            {
                vol.Required(CONF_AUTO_OFF_MINUTES, default=current): selector.NumberSelector(
                    selector.NumberSelectorConfig(
                        min=0, max=MAX_AUTO_OFF_MINUTES, step=1, mode=selector.NumberSelectorMode.BOX,
                        unit_of_measurement="min",
                    )
                )
            }
        )
        return self.async_show_form(step_id="init", data_schema=schema)
