"""Test the packaged integration against Home Assistant's actual APIs."""

import json
from pathlib import Path
from types import SimpleNamespace
from unittest import IsolatedAsyncioTestCase, TestCase
from unittest.mock import AsyncMock, patch

from aiohttp.test_utils import TestClient, TestServer
from homeassistant.components.http import HomeAssistantHTTP
from homeassistant.components.http.cors import setup_cors
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType

from custom_components.hholove_localtuya import (
    async_setup, async_setup_entry, async_unload_entry,
)
from custom_components.hholove_localtuya.config_flow import HholoveLocaltuyaConfigFlow

ROOT = Path(__file__).resolve().parents[1]
INTEGRATION = ROOT / "custom_components" / "hholove_localtuya"


class LifecycleTests(IsolatedAsyncioTestCase):
    async def test_only_frontend_assets_are_public(self):
        http = SimpleNamespace(async_register_static_paths=AsyncMock())
        hass = SimpleNamespace(http=http)
        self.assertTrue(await async_setup(hass, {}))
        paths = http.async_register_static_paths.call_args.args[0]
        self.assertEqual(len(paths), 1)
        path = paths[0]
        self.assertEqual(path.url_path, "/hholove_localtuya")
        self.assertEqual(Path(path.path), INTEGRATION / "www")
        self.assertFalse(path.cache_headers)
        self.assertTrue((Path(path.path) / "o-sitter.js").is_file())
        self.assertFalse((Path(path.path) / "o-sitter-script.yaml").exists())

    async def test_http_serves_bundle_but_not_private_assets(self):
        hass = HomeAssistant(str(ROOT))
        http = HomeAssistantHTTP(
            hass=hass, ssl_certificate=None, ssl_peer_certificate=None,
            ssl_key=None, server_host=None, server_port=8123,
            trusted_proxies=[], ssl_profile="modern",
        )
        hass.http = http
        setup_cors(http.app, [])
        await async_setup(hass, {})
        async with TestClient(TestServer(http.app)) as client:
            response = await client.get("/hholove_localtuya/o-sitter.js?v=0.1.0")
            self.assertEqual(response.status, 200)
            self.assertEqual(await response.text(), (INTEGRATION / "www/o-sitter.js").read_text())
            self.assertNotIn("max-age=2678400", response.headers.get("Cache-Control", ""))
            for name in ("manifest.json", "o-sitter-script.yaml", "o-sitter-template.yaml"):
                response = await client.get(f"/hholove_localtuya/{name}")
                self.assertEqual(response.status, 404)

    async def test_entry_lifecycle_does_not_register_resources(self):
        # Deliberately no frontend or Lovelace APIs: neither should be touched.
        hass = SimpleNamespace()
        entry = SimpleNamespace()
        self.assertTrue(await async_setup_entry(hass, entry))
        self.assertTrue(await async_unload_entry(hass, entry))

    async def test_user_confirmation_and_duplicate_prevention(self):
        flow = HholoveLocaltuyaConfigFlow()
        flow.hass = HomeAssistant(str(ROOT))
        flow.context = {"source": "user"}
        flow.handler = "hholove_localtuya"
        with patch.object(flow, "_async_current_entries", return_value=[]):
            result = await flow.async_step_user()
            self.assertEqual(result["type"], FlowResultType.FORM)
            result = await flow.async_step_user({})
            self.assertEqual(result["type"], FlowResultType.CREATE_ENTRY)
            self.assertEqual(result["data"], {})
        with patch.object(flow, "_async_current_entries", return_value=[object()]):
            result = await flow.async_step_user({})
            self.assertEqual(result["type"], FlowResultType.ABORT)
            self.assertEqual(result["reason"], "single_instance_allowed")


class PackageTests(TestCase):
    def test_distribution_is_self_contained(self):
        manifest = json.loads((INTEGRATION / "manifest.json").read_text())
        self.assertEqual(manifest["domain"], INTEGRATION.name)
        self.assertEqual(set(manifest["dependencies"]), {"frontend", "http"})
        self.assertTrue(manifest["single_config_entry"])
        self.assertEqual(manifest["version"], json.loads((ROOT / "package.json").read_text())["version"])
        for filename in ("o-sitter-script.yaml", "o-sitter-template.yaml", "templates/o-sitter.yaml", "translations/en.json", "brand/icon.png", "www/o-sitter.js", "www/THIRD_PARTY_LICENSES.txt"):
            self.assertTrue((INTEGRATION / filename).is_file(), filename)
        card = (INTEGRATION / "www/o-sitter.js").read_text()
        self.assertNotIn("cdn.jsdelivr.net", card)
        self.assertIn('o_sitter-card', card)
