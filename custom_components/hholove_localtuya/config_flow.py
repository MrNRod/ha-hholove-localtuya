"""Set up the O Sitter asset integration."""

from typing import Any

import voluptuous as vol

from homeassistant.config_entries import ConfigFlow, ConfigFlowResult

from .const import DOMAIN


class HholoveLocaltuyaConfigFlow(ConfigFlow, domain=DOMAIN):
    """Enable one shared card server, regardless of the number of feeders."""

    VERSION = 1

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Confirm setup; device credentials belong to LocalTuya."""
        if self._async_current_entries():
            return self.async_abort(reason="single_instance_allowed")
        if user_input is not None:
            return self.async_create_entry(title="HHOLOVE for LocalTuya", data={})
        return self.async_show_form(step_id="user", data_schema=vol.Schema({}))
