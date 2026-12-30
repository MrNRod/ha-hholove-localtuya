# O Sitter for hass-localtuya

Home Assistant assets for the **HHOLOVE O Sitter** pet feeder/camera, built on top of the [hass-localtuya](https://github.com/xZetsubou/hass-localtuya) custom integration. Lets you control and monitor the O Sitter entirely locally, with a purpose-built Lovelace dashboard card.

The O Sitter's Tuya DPs pack several settings into single JSON/string blobs instead of exposing them individually (e.g. mic, pet tracking, and LED state are all bits inside one DP). This project decodes those into normal Home Assistant entities and ships a dashboard card to control them.

Distributed as a [Home Assistant Marketplace](https://hacs.xyz/) custom repository (category: Plugin) — see [Installation](#installation).

## Contents

| Path | Purpose |
|---|---|
| `custom_components/localtuya/templates/o_sitter.yaml` | LocalTuya **device template** — the full DP catalog (selects, numbers, switches, buttons, sensors) for the O Sitter, so it can be picked from the product list when adding the device. |
| `templates/o_sitter.yaml` | Home Assistant `template:` entities that unpack the O Sitter's JSON/string DPs into individual sensors, switches, numbers, and a select, writing back via `localtuya.set_dp`. |
| `scripts/o_sitter.yaml` | Two scripts: `o_sitter_set_config` (the single, queued write path for every setting packed into DP 246) and `o_sitter_set_sound` (swaps the sound in DPs 233/251). The switches, numbers and selects above call them. |
| `o_sitter.js` | Custom Lovelace card `custom:o_sitter-card` — a tabbed dashboard (Feed / Camera / Settings / Security / Info) for the decoded entities. Lives at repo root so the Marketplace (category: Plugin) can discover and install it. |

## Requirements

- Home Assistant
- [hass-localtuya](https://github.com/xZetsubou/hass-localtuya) installed, with the O Sitter added as a local Tuya device (local key + device ID via the Tuya IoT platform, per the LocalTuya docs)

## Installation

### Installing via the Marketplace

This repo carries the Marketplace manifest (`hacs.json`, category: Plugin), so it can be added under Settings → Marketplace → Custom repositories using this repo's URL. The Marketplace will install `o_sitter.js` as a Lovelace resource automatically.

The LocalTuya device template and the `template:` YAML below are **not** installed by the Marketplace (its plugins only manage the frontend resource) — copy those in manually per steps 1–3.

### 1. LocalTuya device template (optional, speeds up device setup)

Copy `custom_components/localtuya/templates/o_sitter.yaml` into `<config>/custom_components/localtuya/templates/`, then restart Home Assistant. When adding the O Sitter in the LocalTuya config flow, pick it from the product template list to auto-fill all DPs.

If you added the device with an earlier version of this template, it has LocalTuya `select` entities for DPs 233 and 251. Remove them (and add sensors for those two DPs) before loading the template selects, or the entity IDs will clash.

### 2. Device ID secret

Add your O Sitter's Tuya device ID to `<config>/secrets.yaml`:

```yaml
o_sitter_device_id: bf0123456789abcdef
```

The templates and script read it with `!secret o_sitter_device_id`, so you never edit the device ID into the YAML itself.

### 3. Script and template entities

- Merge `scripts/o_sitter.yaml` into your scripts (`scripts.yaml`, or under `script:` via `!include`). It defines `script.o_sitter_set_config`.
- Merge `templates/o_sitter.yaml` into your `template:` configuration (directly in `configuration.yaml`, or via `!include`).

Before use, confirm the source entity IDs referenced (`sensor.o_sitter_device_config_json`, `sensor.o_sitter_device_info`, `sensor.o_sitter_laser_call_sound_raw`, `sensor.o_sitter_feeding_call_sound_raw`, `sensor.o_sitter_privacy_schedule_raw`, `sensor.o_sitter_battery_status`, `sensor.o_sitter_food_storage_status`) match what LocalTuya generated for DPs 246, 243, 233, 251, 234, 238, and 239 on your setup — rename if they differ.

Restart Home Assistant (or reload template entities and scripts) afterward.

### 4. Lovelace card (manual alternative to the Marketplace)

If not installing via the Marketplace, copy `o_sitter.js` to `<config>/www/community/o_sitter/o_sitter.js`, then register it as a dashboard resource:

Settings → Dashboards → Resources → Add Resource
- URL: `/local/community/o_sitter/o_sitter.js`
- Type: JavaScript Module

Add a card with type `custom:o_sitter-card` and fill in the entity IDs via the visual editor (see `getStubConfig()` in the source for every available key).

## Card features

- Live camera snapshot polling with start/stop
- PTZ joystick (Up / Right / Down / Left) plus stop
- Play & Feed: laser pattern select, quick "Add food" buttons, Look at Bowl, gimbal calibration
- Status row: battery, hopper, power source
- Configuration tab: night vision, laser/feeding call sounds, volume, laser motion track
- Security tab: microphone, pet tracking, display detected pets, private mode, feed key lock
- Diagnostics tab: firmware, MAC address, WiFi network, serial number, UUID, advanced timers

## DP reference

From `custom_components/localtuya/templates/o_sitter.yaml`:

| DP | Name | Entity type |
|---|---|---|
| 108 | Night Vision | select |
| 119 | Camera Control (PTZ) | select |
| 160 | Volume | number |
| 247 | Laser Motion Track | number |
| 252 | Add Food | number |
| 235 | Feed Key Lock | switch |
| 241 | Gimbal Calibration | button |
| 244 | Look at Bowl | button |
| 162 | Restart Device | button |
| 238 | Battery Status | sensor |
| 239 | Food Storage Status | sensor |
| 249 | Power Mode | sensor |
| 231 | Hopper Food Empty | binary_sensor |
| 233 | Laser Call Sound Raw (JSON incl. `object_name`; drives the **Laser Calling Pet Call** template select) | sensor |
| 251 | Feeding Call Sound Raw (same shape; drives **Feeding Calling Pet Voice**) | sensor |
| 246 | Device Config JSON (packed: `mic`, `trackpet`, `rectOn`, `fc`, `ledoff`, `timeFormat`, `playtm`, `rt`, `pz`) | sensor |
| 243 | Device Info (packed: `mac`, `uuid`, `wifi`, `sn`, `ver`) | sensor |
| 234 | Privacy Schedule Raw | sensor |

## Test the card locally

Run `docker compose -f .devcontainer/compose.yaml up -d` from the repository root. Open [Home Assistant](http://127.0.0.1:8124/), create a local test account on first use, then open [O Sitter](http://127.0.0.1:8124/o-sitter/0). This uses the official Home Assistant Container and real dashboard components. No Marketplace, Tuya login, or hardware required. The test dashboard simulates feeding, laser mode and microphone; no live camera is configured. The card loads Lit from jsDelivr. Hard-refresh after editing `o_sitter.js`.

Use the adjacent helpers to change DP 238 (battery), DP 239 (storage), and DP 231 (empty, independent of storage). A blockage or jam takes icon priority over empty. DP 249 has no verified value mapping here; enter an observed power state or leave it unknown. The fast standalone `preview.html` uses the same raw status inputs with mock UI components.

Stop with `docker compose -f .devcontainer/compose.yaml down`. The dedicated volume retains the test account; append `-v` only to erase the preview data.

## Quirks discovered during reverse-engineering

- **Battery status (DP 238) is inverted** from the generic Tuya spec: `0` = batteries installed and fine, `4` = no batteries — not the usual "0 = critical" convention. Values 1–3 are unconfirmed.
- **DP 234 (private mode) format**: `"0#start_epoch,end_epoch"` = manual mode active, `"1#Mon|Tue|..."` = scheduled mode active, `""` = off entirely. The Private Mode switch in `templates/o_sitter.yaml` only reflects manual mode — it shows off when a schedule is active instead, which is expected.
- **DP 246 is a single JSON blob** covering mic, pet tracking, display-detected-pets, leftover detection, light, time format, play time, reset duration, and timezone offset. Every write goes through `script.o_sitter_set_config`, which does a read-modify-write of the whole blob (`combine()`) so unrelated settings aren't clobbered. The script runs in `queued` mode and waits for the device to echo each change before the next write starts, so quick successive toggles can't overwrite each other with a stale copy of the blob.
- **DP 233 / 251 (call sounds) carry vendor storage credentials.** Each value is a JSON object with the vendor's object-storage access details plus an `object_name` (the sound file). This project deliberately ships none of those credentials: the template selects read the value your own device already reports, change only `object_name`, and write it back via `script.o_sitter_set_sound`. The selects show *unavailable* until the device has reported a value once (set a sound from the Tuya app if so), and the script refuses to write if the current value has no credentials.

## Using the card with Tuya Local instead

The **Camera pet feeder** profile (`ct_cmwos_ositter_camera_petfeeder`, product ID `qea4aetqi9ibnumu`) in Tuya Local covers all 18 DPs in this project's LocalTuya device template. Tuya Local exposes the packed settings, device information, and call sounds directly, so do not install this project's `templates/o_sitter.yaml` or `scripts/o_sitter.yaml` just to use the card with Tuya Local.

Set the card's entity IDs in the visual editor rather than relying on the LocalTuya defaults. In particular, map `ptz_entity` to **PTZ control** (DP 119), `laser_entity` to the **Laser motion track** select (DP 247), and `add_food_entity` to **Dispense food** (DP 252). The quick-feed buttons send the same values (1, 2, and 4), and the laser select uses the same five patterns. Verify feeding behavior on the device before relying on it in automations.

| Capability | Tuya Local behavior |
|---|---|
| Manual privacy | This project's switch builds a timed DP 234 command. Tuya Local exposes DP 234 as hidden **Privacy mode schedule** text; its **Privacy mode** switch is DP 105, not a drop-in replacement. Leave `private_mode_entity` unmapped if you need the timed behavior. |
| PTZ stop | The four directions match, but neither profile supplies the stop switch referenced by the card. A working stop command for this model has not been verified. |
| Camera | Assign `camera_entity` explicitly. Tuya Local returns an image only if the device reports DP 115; the profile does not start a live stream or request a fresh snapshot. |
| Call sounds | Both profiles use the device's reported payload and replace only the filename. If the device has not reported a sound payload, try setting a sound in the vendor app first. |

Tuya Local also maps controls beyond this project's device template, including image flip, timestamp overlay, motion sensitivity, recording mode, and SD card format status. Optional DPs may not be available on every unit or firmware version. Do not share raw DP dumps without redacting the vendor credentials in DPs 233 and 251.

## Credits / sources

- [hass-localtuya (xZetsubou fork)](https://github.com/xZetsubou/hass-localtuya) — the actively maintained LocalTuya integration this project depends on and extends via a device template, including cloud API and device-template support.
- [rospogrigio/localtuya](https://github.com/rospogrigio/localtuya) — the original LocalTuya integration the above fork descends from.
- [Lit](https://lit.dev/) — web component library used for the Lovelace card, loaded from the [lit/dist](https://github.com/lit/dist) CDN build via jsDelivr.
- [Home Assistant Marketplace](https://hacs.xyz/) — the store this project is intended to be distributed through.
- HHOLOVE O Sitter DP behavior reverse-engineered by observation of the device's Tuya DPs and vendor app traffic.

## License

[Apache License 2.0](LICENSE).
