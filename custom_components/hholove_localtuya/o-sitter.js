import { LitElement, html, css } from "https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js";

/* ===================== THE CARD ===================== */
class O_SitterCard extends LitElement {
  static properties = {
    config: { state: true },
    _hass: { state: true },
    _menuOpen: { state: true },
    _cameraLive: { state: true },
    _openSetting: { state: true },
  };

  static styles = css`
    :host {
      --o_sitter-border-radius: 12px;
      --o_sitter-spacing-xs: 4px;
      --o_sitter-spacing-sm: 8px;
      --o_sitter-spacing-md: 12px;
      --o_sitter-spacing-lg: 16px;
      --o_sitter-spacing-xl: 20px;
    }

    .o_sitter-wrap {
      padding: var(--o_sitter-spacing-lg) var(--o_sitter-spacing-lg) var(--o_sitter-spacing-lg);
    }

    /* ===== CAMERA ===== */
    .o_sitter-camera {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 9;
      border-radius: var(--o_sitter-border-radius);
      overflow: hidden;
      margin-bottom: var(--o_sitter-spacing-lg);
      background: var(--secondary-background-color, #222);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .o_sitter-camera img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .o_sitter-camera-placeholder {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--o_sitter-spacing-md);
      color: var(--secondary-text-color);
    }

    .o_sitter-camera-placeholder ha-icon {
      --mdc-icon-size: 48px;
      opacity: 0.5;
    }

    .o_sitter-camera-btn {
      position: absolute;
      bottom: var(--o_sitter-spacing-md);
      right: var(--o_sitter-spacing-md);
      padding: 8px 16px;
      border: none;
      border-radius: 6px;
      background: var(--primary-color);
      color: white;
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
      transition: all 0.2s ease;
    }

    .o_sitter-camera-btn:hover {
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
      transform: translateY(-1px);
    }

    /* ===== STATUS ROW ===== */
    .o_sitter-status-row {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 12px;
      color: var(--secondary-text-color);
      --mdc-icon-size: 20px;
    }

    .o_sitter-status-row h2 {
      margin: 0 auto 0 0;
      font-size: 1.2rem;
      font-weight: 500;
      color: var(--primary-text-color);
      overflow-wrap: anywhere;
    }

    .o_sitter-status-row .ok { color: var(--success-color, #389761); }
    .o_sitter-status-row .warning { color: var(--warning-color, #e69500); }
    .o_sitter-status-row .error { color: var(--error-color, #db4437); }
    .o_sitter-buttons.o_sitter-feed { grid-template-columns: repeat(3, 1fr); }

    /* ===== HEADER ===== */
    /* The card is one page. The status row sits in a header with the menu button, which opens
       the settings list in place of the page. Colours are theme variables only. */
    .o_sitter-header {
      display: flex;
      align-items: center;
      gap: var(--o_sitter-spacing-sm);
      margin-bottom: var(--o_sitter-spacing-lg);
    }

    .o_sitter-header .o_sitter-status-row {
      flex: 1;
      margin: 0;
    }

    .o_sitter-menu-button {
      appearance: none;
      background: none;
      border: none;
      border-radius: 50%;
      padding: var(--o_sitter-spacing-sm);
      color: var(--primary-text-color);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .o_sitter-menu-button:hover {
      background: var(--secondary-background-color);
    }

    .o_sitter-menu-button ha-icon {
      --mdc-icon-size: 24px;
    }

    /* ===== MENU ===== */
    /* The Settings tab lists its groups; opening one shows its entities in place. */
    .o_sitter-menu-item {
      display: flex;
      align-items: center;
      gap: var(--o_sitter-spacing-md);
      width: 100%;
      padding: var(--o_sitter-spacing-md);
      background: none;
      border: none;
      border-bottom: 1px solid var(--divider-color);
      font-family: inherit;
      font-size: 15px;
      color: var(--primary-text-color);
      text-align: left;
      cursor: pointer;
    }

    .o_sitter-menu-item:hover {
      background: var(--secondary-background-color);
    }

    .o_sitter-menu-item ha-icon:first-child {
      color: var(--state-icon-color, var(--primary-text-color));
    }

    .o_sitter-menu-item .o_sitter-menu-chevron {
      margin-left: auto;
      color: var(--secondary-text-color);
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    /* ===== JOYSTICK / CONTROL ===== */
    .o_sitter-joystick {
      position: relative;
      width: 200px;
      height: 200px;
      margin: 0 auto var(--o_sitter-spacing-lg);
      background: radial-gradient(
        circle,
        var(--secondary-background-color, #393e46) 0 30%,
        var(--card-background-color, #222831) 31% 100%
      );
      border-radius: 50%;
      border: 2px solid var(--divider-color, #555);
      box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);
    }

    .o_sitter-joystick ha-icon {
      position: absolute;
      transform: translate(-50%, -50%);
      cursor: pointer;
      color: var(--primary-text-color);
      --mdc-icon-size: 24px;
      padding: 10px;
      opacity: 0.7;
      transition: all 0.1s ease;
      border-radius: 50%;
    }

    .o_sitter-joystick ha-icon:hover {
      color: var(--primary-color);
      opacity: 1;
      background: var(--primary-color);
      color: white;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }

    .o_sitter-joystick ha-icon:active {
      transform: translate(-50%, -50%) scale(0.95);
    }

    /* ===== BUTTON GROUPS ===== */
    .o_sitter-buttons {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--o_sitter-spacing-md);
      margin-bottom: var(--o_sitter-spacing-lg);
    }

    .o_sitter-buttons button,
    .o_sitter-buttons ha-control-button {
      padding: var(--o_sitter-spacing-md);
      border: none;
      border-radius: 6px;
      background: var(--secondary-background-color, #333);
      color: var(--primary-text-color);
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .o_sitter-buttons button:hover,
    .o_sitter-buttons ha-control-button:hover {
      background: var(--primary-color);
      color: white;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }

    .o_sitter-buttons button:active,
    .o_sitter-buttons ha-control-button:active {
      transform: scale(0.97);
    }

    /* ===== SECTIONS ===== */
    .o_sitter-section {
      margin-bottom: var(--o_sitter-spacing-xl);
    }

    .o_sitter-section-title {
      display: flex;
      align-items: center;
      gap: var(--o_sitter-spacing-sm);
      padding-bottom: var(--o_sitter-spacing-md);
      border-bottom: 1px solid var(--divider-color, #444);
      margin-bottom: var(--o_sitter-spacing-md);
      font-size: 13px;
      font-weight: 600;
      color: var(--primary-text-color);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .o_sitter-section-title ha-icon {
      --mdc-icon-size: 16px;
      opacity: 0.8;
    }

    /* ===== CONTROLS / SELECTS ===== */
    .o_sitter-select-row,
    .o_sitter-number-row {
      margin-bottom: var(--o_sitter-spacing-md);
    }

    .o_sitter-select-row label,
    .o_sitter-number-row label {
      display: block;
      font-size: 12px;
      font-weight: 500;
      color: var(--secondary-text-color);
      margin-bottom: var(--o_sitter-spacing-sm);
    }

    .o_sitter-select-row select,
    .o_sitter-number-row input {
      width: 100%;
      padding: var(--o_sitter-spacing-sm) var(--o_sitter-spacing-md);
      border-radius: 6px;
      border: 1px solid var(--divider-color, #555);
      background: var(--card-background-color);
      color: var(--primary-text-color);
      font-size: 13px;
      transition: border-color 0.2s ease;
    }

    .o_sitter-select-row select:hover,
    .o_sitter-number-row input:hover {
      border-color: var(--primary-color);
    }

    .o_sitter-select-row select:focus,
    .o_sitter-number-row input:focus {
      outline: none;
      border-color: var(--primary-color);
      box-shadow: 0 0 0 2px rgba(
        var(--primary-color, 66, 165, 245),
        0.1
      );
    }

    /* ===== ENTITY ROWS ===== */
    .o_sitter-entity-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: var(--o_sitter-spacing-md) 0;
      border-bottom: 1px solid var(--divider-color, #333);
      font-size: 13px;
      gap: var(--o_sitter-spacing-md);
    }

    .o_sitter-entity-row:last-child {
      border-bottom: none;
    }

    .o_sitter-entity-name {
      color: var(--primary-text-color);
      flex: 1;
      display: flex;
      align-items: center;
      gap: var(--o_sitter-spacing-sm);
      font-weight: 500;
    }

    .o_sitter-entity-state {
      color: var(--secondary-text-color);
      font-size: 12px;
    }

    .o_sitter-inline-select,
    .o_sitter-inline-number,
    .o_sitter-inline-button {
      padding: var(--o_sitter-spacing-sm) var(--o_sitter-spacing-md);
      border-radius: 4px;
      border: 1px solid var(--divider-color, #555);
      background: var(--card-background-color);
      color: var(--primary-text-color);
      font-size: 12px;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .o_sitter-inline-select:hover,
    .o_sitter-inline-number:hover {
      border-color: var(--primary-color);
    }

    .o_sitter-inline-button {
      border: none;
      background: var(--secondary-background-color, #333);
      font-weight: 500;
    }

    .o_sitter-inline-button:hover {
      background: var(--primary-color);
      color: white;
    }

    /* ===== SLIDER ===== */
    .o_sitter-slider-row {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: var(--o_sitter-spacing-sm);
    }

    ha-control-slider {
      --control-slider-color: var(--primary-color);
      height: 40px;
    }

    /* ===== EMPTY STATE ===== */
    .o_sitter-empty-state {
      padding: var(--o_sitter-spacing-xl) var(--o_sitter-spacing-lg);
      text-align: center;
      color: var(--secondary-text-color);
    }

    .o_sitter-empty-state ha-icon {
      --mdc-icon-size: 32px;
      opacity: 0.5;
      display: block;
      margin-bottom: var(--o_sitter-spacing-md);
    }

    /* ===== STATUS BADGE ===== */
    .o_sitter-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 11px;
      font-weight: 600;
      background: var(--secondary-background-color, #333);
      color: var(--primary-text-color);
    }

    .o_sitter-badge.ok {
      background: rgba(76, 175, 80, 0.2);
      color: #4caf50;
    }

    .o_sitter-badge.warning {
      background: rgba(255, 152, 0, 0.2);
      color: #ff9800;
    }

    .o_sitter-badge.error {
      background: rgba(244, 67, 54, 0.2);
      color: #f44336;
    }

    .o_sitter-badge ha-icon {
      --mdc-icon-size: 12px;
    }
  `;

  constructor() {
    super();
    this._menuOpen = false;
    this._openSetting = null;
    this._cameraLive = false;
    this._cameraTimer = null;
  }

  setConfig(config) {
    if (!config.camera_entity) {
      throw new Error("You must define 'camera_entity'");
    }
    this.config = config;
  }

  set hass(hass) {
    this._hass = hass;
  }

  get hass() {
    return this._hass;
  }

  getCardSize() {
    return 12;
  }

  static getConfigElement() {
    return document.createElement("o_sitter-card-editor");
  }

  static getStubConfig() {
    return {
      title: "O Sitter",
      // Camera Feed
      camera_entity: "camera.o_sitter",

      // Camera control: one button per direction (DP 119 is a command, not a setting)
      ptz_up_entity: "button.o_sitter_camera_up",
      ptz_right_entity: "button.o_sitter_camera_right",
      ptz_down_entity: "button.o_sitter_camera_down",
      ptz_left_entity: "button.o_sitter_camera_left",

      // Play Controls
      laser_entity: "select.o_sitter_laser_mode", // For laser patterns
      add_food_entity: "number.o_sitter_add_food", // Dispense food
      look_at_bowl_entity: "button.o_sitter_look_at_bowl",
      calibrate_entity: "button.o_sitter_gimbal_calibration",

      // Status Row
      battery_entity: "sensor.o_sitter_battery",
      food_storage_entity: "sensor.o_sitter_food_storage",
      hopper_empty_entity: "binary_sensor.o_sitter_hopper_food_empty",
      power_entity: "sensor.o_sitter_power",

      // Configuration Settings
      volume_entity: "number.o_sitter_volume",
      night_vision_entity: "select.o_sitter_night_vision",
      laser_call_entity: "select.o_sitter_laser_calling_pet_call",
      feeding_call_entity: "select.o_sitter_feeding_calling_pet_voice",

      // Security Switches
      microphone_entity: "switch.o_sitter_microphone",
      pet_tracking_entity: "switch.o_sitter_automatic_pet_tracking",
      display_pets_entity: "switch.o_sitter_display_detected_pets",
      leftover_detection_entity: "switch.o_sitter_leftover_detection",
      light_entity: "switch.o_sitter_light",
      time_format_entity: "switch.o_sitter_time_format",
      private_mode_entity: "switch.o_sitter_private_mode",
      feed_lock_entity: "switch.o_sitter_feed_key_lock",

      // Advanced Settings
      play_time_entity: "number.o_sitter_pet_summon_duration",
      reset_duration_entity: "number.o_sitter_device_reset_duration",
      timezone_offset_entity: "number.o_sitter_time_zone_offset",

      // Diagnostics (the rest of the device's header: serial, MAC, firmware, is on the
      // device page, not an entity)
      wifi_network_entity: "sensor.o_sitter_wi_fi_network",

      // Additional custom entities (can be populated in editor)
      config_entities: [
      ],
      security_entities: [
        "binary_sensor.o_sitter_hopper_food_empty",
      ],
      diagnostic_entities: [
        "button.o_sitter_restart_device",
      ],
    };
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._stopCameraPolling();
  }

  _call(entityId, service, data = {}) {
    if (!entityId || !this._hass) return;
    const [domain] = entityId.split(".");
    const svc = service.includes(".") ? service.split(".")[1] : service;
    const svcDomain = service.includes(".") ? service.split(".")[0] : domain;
    this._hass.callService(svcDomain, svc, { entity_id: entityId, ...data });
  }

  _startCameraPolling() {
    this._cameraLive = true;
    this._cameraTimer = setInterval(() => this.requestUpdate(), 3000);
  }

  _stopCameraPolling() {
    this._cameraLive = false;
    if (this._cameraTimer) {
      clearInterval(this._cameraTimer);
      this._cameraTimer = null;
    }
  }

  _cameraUrl() {
    const c = this.config;
    const st = this._hass?.states?.[c.camera_entity];
    if (st && st.attributes.entity_picture) {
      return st.attributes.entity_picture + "&t=" + Date.now();
    }
    return "";
  }

  _getEntityState(entityId) {
    if (!entityId) return null;
    return this._hass?.states?.[entityId];
  }

  _getStatusBadgeClass(value) {
    if (!value) return "";
    const str = String(value).toLowerCase();
    if (str === "normal" || str === "full" || str === "on") return "ok";
    if (str === "blocked" || str === "jammed" || str === "unknown") return "warning";
    return "";
  }

  _renderCamera() {
    if (this._cameraLive) {
      return html`
        <div class="o_sitter-camera">
          <img src=${this._cameraUrl()} alt="O Sitter Camera Feed" />
          <button class="o_sitter-camera-btn" @click=${() => this._stopCameraPolling()}>
            ✕ Stop Viewing
          </button>
        </div>
      `;
    }
    return html`
      <div class="o_sitter-camera">
        <div class="o_sitter-camera-placeholder">
          <ha-icon icon="mdi:cctv"></ha-icon>
          <span>Camera Feed</span>
        </div>
        <button class="o_sitter-camera-btn" @click=${() => this._startCameraPolling()}>
          View Camera
        </button>
      </div>
    `;
  }

  _statusIcon(label, entity, variants, fallback) {
    const state = this._getEntityState(entity)?.state ?? "Unavailable";
    const text = `${label}: ${state}`;
    const [, icon, tone] = variants.find(([pattern]) => pattern.test(state)) ?? [null, fallback, ""];
    return html`<span role="img" aria-label=${text} title=${text} class=${tone}>
      <ha-icon aria-hidden="true" icon=${`mdi:${icon}`}></ha-icon>
    </span>`;
  }

  _renderStatusRow() {
    const c = this.config;
    const empty = this._getEntityState(c.hopper_empty_entity)?.state === "on";
    return html`
      <div class="o_sitter-status-row">
        <h2>${c.title || "O Sitter"}</h2>
        ${this._statusIcon("Battery", c.battery_entity, [
          [/^(4|no batteries installed|missing)$/i, "battery-off-outline", "warning"],
          [/^(0|full(?: \(batteries installed\))?|normal)$/i, "battery", "ok"],
          [/^(low|critical|empty)$/i, "battery-alert", "error"],
          [/^charging$/i, "battery-charging", "ok"],
        ], "battery-unknown")}
        ${this._statusIcon(empty ? "Hopper empty · storage" : "Hopper", c.food_storage_entity, [
          [/^(1|blocked)$/i, "alert-circle-outline", "warning"],
          [/^(2|jammed)$/i, "alert-octagon", "error"],
          [empty ? /.*/ : /^empty$/i, "bowl-outline", "error"],
          [/^(0|normal|full)$/i, "bowl-mix", "ok"],
        ], "help-circle-outline")}
        ${this._statusIcon("Power", c.power_entity, [
          [/^(ac|dc|usb|mains|external|adapter|plugged in|on)( power)?$/i, "power-plug", "ok"],
          [/^batter(y|ies)( power| mode)?$/i, "battery-clock-outline", "warning"],
          [/^(off|disconnected|unplugged)$/i, "power-plug-off", "error"],
        ], "power")}
      </div>
    `;
  }

  _renderDirectionPad() {
    const c = this.config;
    // Each direction is a button: DP 119 is a command with no state, so a press always sends
    // its value (Up after Down included, and the same direction twice).
    const dirs = [
      { icon: "mdi:arrow-up", top: "10%", left: "50%", entity: c.ptz_up_entity, label: "Camera up" },
      { icon: "mdi:arrow-right", top: "50%", left: "90%", entity: c.ptz_right_entity, label: "Camera right" },
      { icon: "mdi:arrow-down", top: "90%", left: "50%", entity: c.ptz_down_entity, label: "Camera down" },
      { icon: "mdi:arrow-left", top: "50%", left: "10%", entity: c.ptz_left_entity, label: "Camera left" },
    ];
    return html`
      <div class="o_sitter-joystick">
        ${dirs.map(
          (d) => html`
            <ha-icon
              icon=${d.icon}
              style="top:${d.top};left:${d.left}"
              role="button"
              aria-label=${d.label}
              @click=${() => this._call(d.entity, "button.press")}
            ></ha-icon>
          `
        )}
      </div>
    `;
  }

  _settingsGroups() {
    const c = this.config;
    return [
      {
        key: "camera",
        icon: "mdi:camcorder",
        title: "Camera",
        entities: [c.volume_entity, c.night_vision_entity, c.laser_call_entity, c.feeding_call_entity],
      },
      {
        key: "security",
        icon: "mdi:shield-home-outline",
        title: "Security",
        entities: [
          c.microphone_entity,
          c.pet_tracking_entity,
          c.display_pets_entity,
          c.private_mode_entity,
          c.feed_lock_entity,
          ...(c.security_entities || []),
        ],
      },
      {
        key: "device",
        icon: "mdi:cog-outline",
        title: "Device",
        entities: [
          c.leftover_detection_entity,
          c.light_entity,
          c.time_format_entity,
          ...(c.config_entities || []),
        ],
      },
      {
        key: "advanced",
        icon: "mdi:tune-variant",
        title: "Advanced",
        entities: [c.play_time_entity, c.reset_duration_entity, c.timezone_offset_entity],
      },
      {
        key: "diagnostics",
        icon: "mdi:stethoscope",
        title: "Diagnostics",
        entities: [c.wifi_network_entity, ...(c.diagnostic_entities || [])],
      },
    ].filter((group) => group.entities.filter(Boolean).length > 0);
  }

  _renderSettingsPanel() {
    const open = this._openSetting;
    const groups = this._settingsGroups();

    // The menu: one row per group. The open one is replaced by its entities and a way back,
    // so the list stays one screen long however many settings a device grows.
    if (!open || !groups.some((g) => g.key === open)) {
      return html`
        <div class="o_sitter-menu">
          ${groups.map(
            (g) => html`
              <button class="o_sitter-menu-item" @click=${() => (this._openSetting = g.key)}>
                <ha-icon icon=${g.icon}></ha-icon>
                <span>${g.title}</span>
                <ha-icon class="o_sitter-menu-chevron" icon="mdi:chevron-right"></ha-icon>
              </button>
            `
          )}
        </div>
      `;
    }

    const group = groups.find((g) => g.key === open);
    return html`
      <button class="o_sitter-menu-item" @click=${() => (this._openSetting = null)}>
        <ha-icon icon="mdi:chevron-left"></ha-icon>
        <span>${group.title}</span>
      </button>
      <div class="o_sitter-expansion-body">${this._renderEntityList(group.entities.filter(Boolean))}</div>
    `;
  }

  _renderEntityRow(entityId) {
    const hass = this._hass;
    const st = hass?.states?.[entityId];
    const domain = entityId.split(".")[0];
    const name = st?.attributes?.friendly_name || entityId;

    let control = html`<span class="o_sitter-entity-state">${st ? st.state : "--"}</span>`;

    if (domain === "switch") {
      control = html`<ha-switch
        .checked=${st?.state === "on"}
        @change=${(e) => this._call(entityId, e.target.checked ? "switch.turn_on" : "switch.turn_off")}
      ></ha-switch>`;
    } else if (domain === "select") {
      const options = st?.attributes?.options || [];
      control = html`<select
        class="o_sitter-inline-select"
        @change=${(e) => this._call(entityId, "select.select_option", { option: e.target.value })}
      >
        ${options.map((o) => html`<option value=${o} ?selected=${o === st?.state}>${o}</option>`)}
      </select>`;
    } else if (domain === "number") {
      const min = st?.attributes?.min ?? 0;
      const max = st?.attributes?.max ?? 100;
      const step = st?.attributes?.step ?? 1;
      const val = parseFloat(st?.state ?? min);
      const looksLikeSlider = max - min <= 100 && max - min > 0;

      if (looksLikeSlider) {
        control = html`
          <div class="o_sitter-slider-row">
            <ha-control-slider
              min=${min}
              max=${max}
              step=${step}
              .value=${val}
              @value-changed=${(e) => this._call(entityId, "number.set_value", { value: e.detail.value })}
            ></ha-control-slider>
          </div>
        `;
      } else {
        control = html`<input
          type="number"
          class="o_sitter-inline-number"
          .value=${st?.state ?? ""}
          min=${min}
          max=${max}
          step=${step}
          @change=${(e) => this._call(entityId, "number.set_value", { value: parseFloat(e.target.value) })}
        />`;
      }
    } else if (domain === "button") {
      control = html`<button class="o_sitter-inline-button" @click=${() => this._call(entityId, "button.press")}>
        Press
      </button>`;
    } else if (domain === "binary_sensor") {
      const badgeClass = this._getStatusBadgeClass(st?.state);
      control = html`<div class="o_sitter-badge ${badgeClass}">
        <ha-icon icon="mdi:checkbox-marked-circle"></ha-icon>
        ${st?.state ?? "unknown"}
      </div>`;
    }

    return html`<div class="o_sitter-entity-row">
      <span class="o_sitter-entity-name">${name}</span>
      ${control}
    </div>`;
  }

  _renderEntityList(entities) {
    if (!entities || entities.length === 0) {
      return html`<div class="o_sitter-empty-state">
        <ha-icon icon="mdi:information-outline"></ha-icon>
        <div>No entities configured</div>
      </div>`;
    }
    return entities.map((e) => this._renderEntityRow(e));
  }

  render() {
    if (!this.config) return html``;
    return html`
      <ha-card>
        <div class="o_sitter-wrap">
          <div class="o_sitter-header">
            ${this._renderStatusRow()}
            <button
              class="o_sitter-menu-button"
              aria-label="Settings"
              ?aria-expanded=${this._menuOpen}
              @click=${() => (this._menuOpen = !this._menuOpen)}
            >
              <ha-icon icon=${this._menuOpen ? "mdi:close" : "mdi:menu"}></ha-icon>
            </button>
          </div>
          ${this._menuOpen ? this._renderSettingsPanel() : this._renderMainPanel()}
        </div>
      </ha-card>
    `;
  }

  _renderMainPanel() {
    const c = this.config;
    return html`
      ${this._renderCamera()}
      ${this._renderDirectionPad()}
      <div class="o_sitter-buttons">
        ${c.look_at_bowl_entity
          ? html`<button @click=${() => this._call(c.look_at_bowl_entity, "button.press")}>
              Look at Bowl
            </button>`
          : ""}
        ${c.calibrate_entity
          ? html`<button @click=${() => this._call(c.calibrate_entity, "button.press")}>
              Calibrate
            </button>`
          : ""}
      </div>
      <div class="o_sitter-section">
        <div class="o_sitter-section-title">
          <ha-icon icon="mdi:bowl-mix"></ha-icon>
          Feed
        </div>
        <div class="o_sitter-buttons o_sitter-feed">
          ${[1, 2, 4].map(
            (value) => html`
              <button
                class="o_sitter-btn"
                @click=${() => this._call(c.add_food_entity, "number.set_value", { value })}
              >
                Feed ${value}
              </button>
            `
          )}
        </div>
      </div>
      ${c.laser_entity ? this._renderEntityRow(c.laser_entity) : ""}
    `;
  }
}

/* ===================== THE CONFIG EDITOR ===================== */
class O_SitterCardEditor extends LitElement {
  static properties = {
    _config: { state: true },
  };

  static styles = css`
    .o_sitter-editor-wrap {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .o_sitter-field {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .o_sitter-field label {
      display: block;
      font-size: 13px;
      color: var(--secondary-text-color);
      font-weight: 500;
    }

    .o_sitter-field input,
    .o_sitter-field textarea {
      width: 100%;
      box-sizing: border-box;
      padding: 8px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #555);
      background: var(--card-background-color);
      color: var(--primary-text-color);
      font-family: inherit;
      font-size: 14px;
    }

    .o_sitter-field textarea {
      min-height: 70px;
      resize: vertical;
    }

    .o_sitter-hint {
      font-size: 11px;
      color: var(--secondary-text-color);
      margin-top: 8px;
      font-style: italic;
    }

    .o_sitter-section-label {
      font-size: 13px;
      font-weight: 600;
      color: var(--primary-text-color);
      margin-top: 16px;
      border-bottom: 1px solid var(--divider-color, #444);
      padding-bottom: 8px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
  `;

  setConfig(config) {
    this._config = config || {};
  }

  set hass(hass) {
    this._hass = hass;
  }

  get hass() {
    return this._hass;
  }

  _fields() {
    return [
      { section: "General" },
      { key: "title", label: "Card Title", type: "text" },

      { section: "Status row" },
      { key: "battery_entity", label: "Battery", type: "text" },
      { key: "food_storage_entity", label: "Food storage", type: "text" },
      { key: "hopper_empty_entity", label: "Hopper empty (DP 231)", type: "text" },
      { key: "power_entity", label: "Power source", type: "text" },

      { section: "Overview tab" },
      { key: "add_food_entity", label: "Add food", type: "text" },
      { key: "laser_entity", label: "Laser mode", type: "text" },

      { section: "Camera tab" },
      { key: "camera_entity", label: "Camera", type: "text" },
      { key: "ptz_up_entity", label: "Camera up", type: "text" },
      { key: "ptz_right_entity", label: "Camera right", type: "text" },
      { key: "ptz_down_entity", label: "Camera down", type: "text" },
      { key: "ptz_left_entity", label: "Camera left", type: "text" },
      { key: "look_at_bowl_entity", label: "Look at bowl", type: "text" },
      { key: "calibrate_entity", label: "Gimbal calibration", type: "text" },

      { section: "Settings tab — Camera" },
      { key: "volume_entity", label: "Volume", type: "text" },
      { key: "night_vision_entity", label: "Night vision", type: "text" },
      { key: "laser_call_entity", label: "Laser call sound", type: "text" },
      { key: "feeding_call_entity", label: "Feeding call voice", type: "text" },

      { section: "Settings tab — Security" },
      { key: "microphone_entity", label: "Microphone", type: "text" },
      { key: "pet_tracking_entity", label: "Automatic pet tracking", type: "text" },
      { key: "display_pets_entity", label: "Display detected pets", type: "text" },
      { key: "private_mode_entity", label: "Private mode", type: "text" },
      { key: "feed_lock_entity", label: "Feed key lock", type: "text" },
      { key: "security_entities", label: "More security entities (one per line)", type: "list" },

      { section: "Settings tab — Device" },
      { key: "leftover_detection_entity", label: "Leftover detection", type: "text" },
      { key: "light_entity", label: "Light", type: "text" },
      { key: "time_format_entity", label: "Time format", type: "text" },
      { key: "config_entities", label: "More device entities (one per line)", type: "list" },

      { section: "Settings tab — Advanced" },
      { key: "play_time_entity", label: "Pet summon duration", type: "text" },
      { key: "reset_duration_entity", label: "Device reset duration", type: "text" },
      { key: "timezone_offset_entity", label: "Time zone offset", type: "text" },

      { section: "Settings tab — Diagnostics" },
      { key: "wifi_network_entity", label: "Wi-Fi network", type: "text" },
      { key: "diagnostic_entities", label: "More diagnostic entities (one per line)", type: "list" },
    ];
  }

  _emitChange(newConfig) {
    this._config = newConfig;
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: newConfig },
        bubbles: true,
        composed: true,
      })
    );
  }

  _onTextInput(key, e) {
    this._emitChange({ ...this._config, [key]: e.target.value });
  }

  _onListInput(key, e) {
    const list = e.target.value
      .split("\n")
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
    this._emitChange({ ...this._config, [key]: list });
  }

  render() {
    const cfg = this._config || {};
    return html`
      <div class="o_sitter-editor-wrap">
        ${this._fields().map((f) => {
      if (f.section) {
        return html`<div class="o_sitter-section-label">${f.section}</div>`;
      }
      if (f.type === "list") {
        const val = Array.isArray(cfg[f.key]) ? cfg[f.key].join("\n") : "";
        return html`
              <div class="o_sitter-field">
                <label>${f.label}</label>
                <textarea .value=${val} @input=${(e) => this._onListInput(f.key, e)}></textarea>
              </div>
            `;
      }
      return html`
            <div class="o_sitter-field">
              <label>${f.label}</label>
              <input type="text" .value=${cfg[f.key] || ""} @input=${(e) => this._onTextInput(f.key, e)} />
            </div>
          `;
    })}
        <div class="o_sitter-hint">
          💡 Type or paste exact entity IDs (e.g. switch.living_room_o_sitter_motion_alarm). Check Developer Tools
          → States for exact names.
        </div>
      </div>
    `;
  }
}

if (!customElements.get("o_sitter-card")) {
  customElements.define("o_sitter-card", O_SitterCard);
}
if (!customElements.get("o_sitter-card-editor")) {
  customElements.define("o_sitter-card-editor", O_SitterCardEditor);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: "o_sitter-card",
  name: "O Sitter Card",
  description: "Custom control card for the O Sitter camera pet feeder with full Home Assistant theming support",
});