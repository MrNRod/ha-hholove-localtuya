# HHOLOVE for LocalTuya

Local controls and a Lovelace card for the **HHOLOVE O Sitter** pet feeder/camera, using [hass-localtuya](https://github.com/xZetsubou/hass-localtuya). Includes device definitions, templates that unpack shared settings, and scripts that preserve unrelated settings when writing changes.

[![Add to Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=MrNRod&repository=ha-hholove-localtuya&category=integration)

**Install as an integration.** Marketplace downloads the card, templates, and scripts together. It does **not** add a dashboard resource or load the YAML; follow the setup steps below. [Older HACS link](https://my.home-assistant.io/redirect/hacs_repository/?owner=MrNRod&repository=ha-hholove-localtuya&category=integration).

[Install](#installation) · [Card setup](#card-setup) · [DP reference](#dp-reference) · [Local preview](#local-preview) · [Tuya Local](#using-tuya-local)

## Features

- Camera snapshots with start/stop polling, four direction buttons, Look at Bowl, and calibration
- Quick-feed buttons (1, 2, 4), laser patterns, and battery/hopper/power icons
- Settings menu: Camera, Security, Device, Advanced, and Diagnostics
- Visual editor for entity mappings and extra settings/diagnostic entities

Camera images require a separately configured `camera` entity. Direction controls require four button entities; the bundled device template still exposes PTZ as a select.

## Installation

Requires **Home Assistant 2025.8.0+** and **hass-localtuya**, with the O Sitter added using its device ID and local key.

All assets are in [`custom_components/hholove_localtuya/`](custom_components/hholove_localtuya/):

| File | Purpose |
|---|---|
| `templates/o-sitter.yaml` | LocalTuya device definition |
| `o-sitter-template.yaml` | Decoded sensors, switches, numbers, and selects |
| `o-sitter-script.yaml` | Queued config writes and call-sound updates |
| `www/o-sitter.js` | Built Lovelace card, including Lit |
| `manifest.json`, `__init__.py`, `config_flow.py` | Integration setup and static card serving |

### 1. Install and enable the integration

Use the Marketplace button above, choose **Integration**, and download the repository. Alternatively, copy `custom_components/hholove_localtuya/` into `<config>/custom_components/` and restart Home Assistant.

Add **HHOLOVE for LocalTuya** under **Settings → Devices & services → Add integration**. One entry serves the card for all feeders; it does not ask for device credentials or replace LocalTuya.

[![Set up HHOLOVE for LocalTuya](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=hholove_localtuya)

This follows the [integration frontend guide](https://contributors.home-assistant.io/marketplace/guides/integrations/#bring-your-own-frontend-code): only `www/` is served, at `/hholove_localtuya/`. Dashboard registration is manual. Unlike a [dashboard plugin](https://contributors.home-assistant.io/marketplace/guides/dashboard/), Marketplace installs the whole integration folder and creates no resource entry.

### 2. Add the device template

Copy `templates/o-sitter.yaml` from the installed integration folder to `<config>/custom_components/localtuya/templates/`. Restart Home Assistant, then select O Sitter when adding the device in LocalTuya.

For older installations, replace the DP 233/251 LocalTuya selects with raw sensors before loading the template selects to avoid entity ID conflicts.

### 3. Add the device ID

In `<config>/secrets.yaml`:

```yaml
o_sitter_device_id: bf0123456789abcdef
```

### 4. Load scripts and entities

Merge the installed `o-sitter-script.yaml` into `scripts.yaml` and `o-sitter-template.yaml` into your `template:` configuration, or reference them with `!include`. For a new configuration:

```yaml
script: !include custom_components/hholove_localtuya/o-sitter-script.yaml
template: !include custom_components/hholove_localtuya/o-sitter-template.yaml
```

If you already have `script:` or `template:`, merge into those sections instead of adding duplicate keys. Reload scripts and template entities afterward. Keep custom edits in your own configuration files: Marketplace updates replace the integration folder.

Match these source entity IDs to those created by LocalTuya:

| DP | Expected sensor (prefix `sensor.`) |
|---|---|
| 246 | `o_sitter_device_config_json` |
| 243 | `o_sitter_device_info` |
| 233 | `o_sitter_laser_call_sound_raw` |
| 251 | `o_sitter_feeding_call_sound_raw` |
| 234 | `o_sitter_privacy_schedule_raw` |
| 238 | `o_sitter_battery_status` |
| 239 | `o_sitter_food_storage_status` |

`script.o_sitter_set_config` serializes DP 246 updates and waits for each device echo. `script.o_sitter_set_sound` changes only the filename in the device's existing sound payload.

### 5. Register the card

After enabling the integration, open **Settings → Dashboards → Resources** (enable Advanced Mode in your profile if needed) and add:

- URL: `/hholove_localtuya/o-sitter.js?v=0.1.0`
- Type: **JavaScript Module**

Add a `custom:o_sitter-card` and assign its entities in the visual editor.

## Card setup

| Setting | Entity / behavior |
|---|---|
| `camera_entity` | Required camera entity for snapshots |
| `ptz_up_entity`, `ptz_right_entity`, `ptz_down_entity`, `ptz_left_entity` | Buttons sending DP 119 commands `"0"`, `"2"`, `"4"`, `"6"`; wrappers are not supplied by this repo |
| `laser_entity` | Laser-mode select |
| `add_food_entity` | Dispense-food number |
| `food_storage_entity` | DP 239 raw or decoded storage sensor |
| `hopper_empty_entity` | DP 231 binary sensor; blocked/jammed storage takes icon priority |
| `power_entity` | DP 249 sensor; literal `power` currently uses the generic power icon |
| `config_entities`, `security_entities`, `diagnostic_entities` | Extra entities in the corresponding settings groups |

See `getStubConfig()` in the card for all mappings. Add firmware, MAC, serial, or UUID sensors to `diagnostic_entities` if wanted.

**Upgrading:** replace `hopper_entity` with `food_storage_entity` and the old `ptz_entity` select with the four button fields. There is no PTZ stop control. Replace any old `/local/community/…` resource with `/hholove_localtuya/o-sitter.js?v=0.1.0` and hard-refresh. Keep only one resource entry for this card.

## DP reference

Product `qea4aetqi9ibnumu`. Sources: [device observations and privacy capture](https://github.com/MrNRod/ha-hholove/blob/explore/tinytuya/docs/hholove-protocol.md#4-o-sitter-device-facts), [sanitized product schema](https://github.com/MrNRod/ha-hholove/blob/explore/tinytuya/docs/o-sitter-schema.json), and [current mappings](https://github.com/MrNRod/ha-hholove/blob/explore/tinytuya/custom_components/hholove/products.py). Observed PTZ codes take precedence over the lab's generic templates.

The first table lists the **18 bundled DPs** and their current LocalTuya entities. Documented findings do not change the YAML automatically.

| DP | Meaning / values | Current LocalTuya entity |
|---|---|---|
| 108 | Night vision, string enum: `"1"` = **Off**, confirmed. The current TinyTuya map uses `"0"` Auto and `"2"` On, but that pair remains provisional. Check against the vendor app. | select |
| 119 | PTZ command: `"0"` Up, `"2"` Right, `"4"` Down, `"6"` Left. `"0"` is movement, **not stop**. Send a command on every press; the TinyTuya integration uses four buttons to permit repeated directions. | select; the card requires separate button wrappers |
| 160 | Volume, integer 0–100. | number |
| 247 | Laser mode: `0` Off, `101` Rectangle, `102` Diamond, `103` Triangle, `104` Random. Schema: integer 0–255; the observed device reported integer `102`. Preserve the reported wire type. Other values and manual laser aiming are unverified. | number backing the template laser select |
| 252 | Add food command; quick-feed values are 1, 2, and 4. Schema range 0–10100 is **not** a verified portion range. | number |
| 235 | Feed key lock (`child_lock_switch`), boolean. May be absent from a status read until configured. | switch |
| 241 | Gimbal calibration (`ptz_adjust`), command. Schema type is string; absent from the sampled status read. | button |
| 244 | Look at bowl (`ptz_watch_bowl`), command. Schema type is string; observed report `"1"` is not proof of a required write payload. | button |
| 162 | Restart device, boolean command; may be absent from status. | button |
| 238 | Battery status, string enum `"0"`–`"4"`: `"0"` = batteries installed/OK, `"4"` = no batteries. Values 1–3 remain unconfirmed; this is not a percentage. | sensor |
| 239 | Food storage status: `"0"` Normal, `"1"` Blocked, `"2"` Jammed. Independent of the empty flag. | sensor |
| 249 | Power supply mode: schema enum `"battery"` / `"power"`; `"power"` was observed on the device. Battery-mode reporting has not been verified in the cited capture. | sensor |
| 231 | Hopper empty flag, boolean; the integrations interpret true as empty. The schema code is misleadingly named `storage_has_food`. Keep separate from DP 239. | binary_sensor |
| 233 | Laser call sound JSON string: vendor storage fields plus `object_name`. Mute is `oSitterVoice/mute.pcm`; an absent/empty DP is the app's Default state, not mute. | raw sensor backing the laser-call template select |
| 251 | Feeding call sound, same JSON shape. Mute is `oSitterVoice/mute.pcm`; the named Default file is `oSitterVoice/feed-1.pcm`. **The current template still maps Mute to an empty filename and needs a separate correction.** | raw sensor backing the feeding-call template select |
| 246 | Device config JSON string: `mic`, `trackpet`, `rectOn`, `fc`, `ledoff`, `timeFormat`, `playtm`, `rt`, `pz`. Observed values were integers. Preserve the full blob on every write. `playtm` is seconds: app presets 60/120/180; 240 also worked. | raw sensor backing template settings |
| 243 | Device info JSON string: `mac`, `uuid`, `wifi`, `sn`, `ver`. | raw sensor backing template info sensors |
| 234 | Privacy schedule (`privacy_model`): confirmed scheduled format described below. The cloud labels it deprecated, but the app still wrote it on 2026-12-30. | raw sensor backing the manual privacy switch |

### Privacy schedule (DP 234)

A capture after selecting **Monday, Wednesday, Friday, 08:00–22:00** in the app returned:

```text
1#08002200||08002200||08002200||
```

After `1#`, split on `|` into **seven fields, Monday through Sunday**. Each selected day holds start `HHMM` followed by end `HHMM`; an unselected day is empty. Preserve trailing empty fields. These are wall-clock times as shown in the app, not epoch timestamps or literal weekday names. The app's day picker starts on Sunday, but this payload starts on Monday. Overnight windows and an all-days schedule have not been captured.

`""` clears privacy. The existing manual command `0#<start_epoch>,<end_epoch>` comes from the older template and was **not captured in this verification**. The current manual switch only shows on for `0#`; a saved `1#` schedule shows off. Turning it on replaces a saved schedule with a manual window, and turning it off clears the schedule too. DP 105 stayed false when the schedule was saved, so it is not a substitute for DP 234.

### Additional DPs outside the bundled template

The sanitized schema currently lists **47 DPs**, while the cited 2026-12-30 status read returned 25; DP 234 appeared in a later read after saving a schedule. Missing from one response does not establish lack of support. “Observed” below means reported in that sample, not verified writable or fully decoded. “Schema only” means listed in the sanitized schema but absent from that sample.

| DP | Schema code / type | Evidence and limits |
|---|---|---|
| 103 | `basic_flip` / boolean | Observed; image-flip control in the schema. |
| 104 | `basic_osd` / boolean | Observed; timestamp/OSD control in the schema. |
| 105 | `basic_private` / boolean | Observed false during DP 234 schedule capture; distinct privacy control. |
| 106 | `motion_sensitivity` / enum `"0"`, `"1"`, `"2"` | Observed string; sensitivity labels not verified here. |
| 115 | `movement_detect_pic` / raw, max length 128 | Schema only. Not a live-video URL or a verified snapshot-request command. |
| 116 | `ptz_stop` / boolean | Schema only; a working stop command remains unverified. |
| 117 | `sd_format_state` / integer | Observed `0`; status meaning not verified. |
| 125 | `siren_sound` / enum `item_1`–`item_10` | Schema only; sound choices not verified. |
| 134 | `motion_switch` / boolean | Observed; motion switch in schema. |
| 149 | `wireless_awake` / boolean | Schema only. |
| 151 | `record_mode` / enum `"1"`, `"2"` | Observed `"1"`; mode labels not verified here. |
| 161 | `motion_tracking` / boolean | Schema only; this project's pet tracking uses DP 246 `trackpet`. |
| 168 | `motion_area_switch` / boolean | Observed. |
| 169 | `motion_area` / string | Observed empty string; region encoding not decoded. |
| 178 | `memory_point_set` / string | Schema only; preset encoding unverified. |
| 185 | `alarm_message` / raw, max length 128 | Schema only. |
| 187 | `pet_detection` / boolean | Schema only. |
| 212 | `initiative_message` / raw, max length 128 | Schema only. |
| 232 | `device_upload_log` / string | Schema only. |
| 236 | `dnd_mode` / string | Schema only; do-not-disturb format unverified. |
| 237 | `schedule` / string | Observed 90-character string; schedule format not decoded here. |
| 240 | `device_status` / string containing JSON | Observed keys include `dnd`, `privacy`, `eat`, `findpet`, `trackon`, `ptz`, `RSSI`, `tz`. TinyTuya exposes a disabled-by-default raw sensor; field meanings are not fully decoded. |
| 242 | `video_report` / string containing JSON | Observed keys `a`, `foc`, `t`, `st`, `c`, `ptz`, `ca`, `tz`, `ao`, `calz`, `cot`, `bn`; not a video stream. |
| 245 | `device_log` / string | Schema only. |
| 248 | `oss_info` / string | Schema only; treat storage/account payloads as sensitive. |
| 250 | `complex_function_ctrl` / string | Schema only, also absent during the privacy capture. No verified manual-laser command. |
| 253 | `bowl_check` / string containing JSON | Observed keys `image`, `outFood`, `type`, `z`; meanings and write behavior unverified. |
| 254 | `can_add_food` / integer 0–100 | Observed `11`; units and semantics unknown. |
| 255 | `offline_feed_record` / string | Observed 56-character string; encoding not decoded here. |

Where the protocol prose differs, this reference follows the sanitized schema: **47 DPs**, no DP 171, and DP 119 enum `"0"`–`"9"`. Only the four documented PTZ directions are verified.

DP 233/251 payloads contain vendor storage credentials. Preserve those fields when changing `object_name`; do not publish raw dumps. TinyTuya can attempt a sound write with blank storage fields, but playback is not established in that case. This repository's script deliberately requires an existing credential-bearing payload.

## Local preview

The devcontainer follows the TinyTuya setup: **Home Assistant 2026.12.4** runs in `ha`; **Python 3.14**, pytest, Ruff, and Node 22 run in `dev`. Open the folder with VS Code's **Reopen in Container**, or run:

```sh
docker compose -f .devcontainer/compose.yaml up -d --build --wait
docker compose -f .devcontainer/compose.yaml exec dev pytest
docker compose -f .devcontainer/compose.yaml exec dev ruff check .
```

The first start installs test dependencies and builds the card. Later starts reuse the Python environment; changes to `requirements_test.txt` refresh it.

Open [Home Assistant](http://127.0.0.1:8125/), create a test account, then open **Card preview** in the sidebar ([direct link](http://127.0.0.1:8125/card-preview/0)). Feeding, laser, microphone, and status helpers are simulated; no feeder or vendor account is needed. No live camera is configured. Port **8125** and separate volumes let this run alongside TinyTuya on 8124. Set `HA_PORT` to override the host port; VS Code can also forward `ha:8123` from its Ports panel.

The whole integration is bind-mounted. Add **HHOLOVE for LocalTuya** under **Settings → Devices & services** to test its setup flow and `/hholove_localtuya/o-sitter.js` endpoint. The preview loads the same bundle through an explicit `/local/` resource so it works before setup. For testing the integration URL in the dashboard, replace the preview resource in `.devcontainer/ha/configuration.yaml`; do not load both URLs together.

After Python edits, restart Home Assistant. After card edits, rebuild and hard-refresh the browser:

```sh
docker compose -f .devcontainer/compose.yaml restart ha
docker compose -f .devcontainer/compose.yaml exec dev npm run build
```

For hardware testing, install hass-localtuya separately in this test instance and follow [Installation](#installation). On Docker Desktop, UDP discovery may not cross the container network; use the feeder's LAN address. The Python test environment and Home Assistant data are independent of your host setup.

Stop with `docker compose -f .devcontainer/compose.yaml down`. Accounts persist in `hholove-localtuya-dev_ha-config`; use `down -v` only to erase this environment's data. The older `ositter-preview_preview` volume is untouched. To reuse it, stop the old preview and set `HA_CONFIG_VOLUME=ositter-preview_preview` consistently for Compose commands.

The fast standalone mock remains available: run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository and open [preview.html](http://127.0.0.1:8000/preview.html). No containers or hardware are required for that preview.

## Using Tuya Local

Tuya Local's **Camera pet feeder** profile (`ct_cmwos_ositter_camera_petfeeder`) covers the 18 bundled DPs and decodes the packed settings directly. Use the card without this repo's script/template YAML, and assign entities in its visual editor.

| Control | Mapping / limitation |
|---|---|
| Laser | **Laser motion track** select (DP 247) |
| Feed | **Dispense food** number (DP 252); verify values 1, 2, 4 on your device |
| PTZ | Wrap the DP 119 select in four button entities; no verified stop command |
| Privacy | DP 105 switch is not the timed DP 234 control; leave `private_mode_entity` unmapped if you need timed privacy |
| Camera | Assign explicitly; DP 115 images, if reported, do not provide a live stream or fresh-snapshot request |
| Call sounds | Need a reported payload; set a sound in the vendor app first if missing |

Other profile controls include image flip, timestamp overlay, motion sensitivity, recording mode, and SD format status. Availability depends on firmware.

## Updates, removal, and releases

After an update, restart Home Assistant and hard-refresh the browser. Update the manual resource's `?v=` suffix to the installed release version if the browser keeps an old card. Recopy the LocalTuya device template when its contents change; copied YAML is not updated automatically.

To remove: remove the card resource and any YAML includes, scripts, or template entities using this bundle; remove the **HHOLOVE for LocalTuya** entry; uninstall it in Marketplace and restart. LocalTuya and its device configuration remain separate.

CI runs hassfest, Marketplace validation (`category: integration`), bundle reproducibility, and integration tests. Before publishing, run the checks and set matching versions in `manifest.json`, `package.json`, the lockfile, and the README resource URL. Tag the release with that version. The built card and all runtime assets must be committed inside `custom_components/hholove_localtuya/`; users do not run npm. The GitHub repository also needs a description, topics, issues enabled, and a passing validation run before catalog submission.

## Sources and license

Built on [hass-localtuya](https://github.com/xZetsubou/hass-localtuya), descended from [rospogrigio/localtuya](https://github.com/rospogrigio/localtuya). The card bundles [Lit](https://lit.dev/); its licenses ship in `www/THIRD_PARTY_LICENSES.txt`. Device findings come from the HHOLOVE lab and TinyTuya project linked in the [DP reference](#dp-reference).

[Apache License 2.0](LICENSE).
