import { LitElement, html, css } from "https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js";

/* ===================== THE CARD ===================== */
class O_SitterCard extends LitElement {
  static properties = {
    config: { state: true },
    _hass: { state: true },
    _activeTab: { state: true },
    _cameraLive: { state: true },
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
      gap: var(--o_sitter-spacing-lg);
      margin-bottom: var(--o_sitter-spacing-lg);
      font-size: 13px;
      color: var(--secondary-text-color);
      flex-wrap: wrap;
    }

    .o_sitter-status-item {
      display: flex;
      align-items: center;
      gap: var(--o_sitter-spacing-sm);
      padding: var(--o_sitter-spacing-sm) var(--o_sitter-spacing-md);
      background: var(--secondary-background-color, #333);
      border-radius: 6px;
      flex: 1;
      min-width: 120px;
    }

    .o_sitter-status-item ha-icon {
      --mdc-icon-size: 18px;
      opacity: 0.8;
    }

    .o_sitter-status-label {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .o_sitter-status-label-text {
      font-size: 11px;
      opacity: 0.7;
    }

    .o_sitter-status-value {
      font-size: 13px;
      font-weight: 500;
      color: var(--primary-text-color);
    }

    /* ===== TABS ===== */
    .o_sitter-tabs {
      display: flex;
      border-bottom: 2px solid var(--divider-color, #444);
      margin-bottom: var(--o_sitter-spacing-lg);
      overflow-x: auto;
      gap: var(--o_sitter-spacing-sm);
    }

    .o_sitter-tab {
      flex: 0 0 auto;
      padding: var(--o_sitter-spacing-sm) var(--o_sitter-spacing-md);
      text-align: center;
      cursor: pointer;
      font-size: 13px;
      font-weight: 500;
      color: var(--secondary-text-color);
      border-bottom: 3px solid transparent;
      transition: all 0.2s ease;
      position: relative;
    }

    .o_sitter-tab:hover {
      color: var(--primary-color, #42a5f5);
      opacity: 0.8;
    }

    .o_sitter-tab.active {
      color: var(--primary-color);
      border-bottom-color: var(--primary-color);
    }

    .o_sitter-panel {
      display: none;
      animation: fadeIn 0.2s ease;
    }

    .o_sitter-panel.active {
      display: block;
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
      margin: var(--o_sitter-spacing-lg) auto;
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
    this._activeTab = "control";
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

      // PTZ Control (select: Up, Right, Down, Left)
      ptz_entity: "select.o_sitter_camera_control",
      ptz_stop_entity: "switch.o_sitter_ptz_stop", // May need to map manually

      // Play Controls
      laser_entity: "select.o_sitter_laser_mode", // For laser patterns
      add_food_entity: "number.o_sitter_add_food", // Dispense food
      look_at_bowl_entity: "button.o_sitter_look_at_bowl",
      calibrate_entity: "button.o_sitter_gimbal_calibration",

      // Status Row
      battery_entity: "sensor.o_sitter_battery_status_text",
      hopper_entity: "sensor.o_sitter_hopper_status_text",
      power_entity: "sensor.o_sitter_power_mode",

      // Configuration Settings
      volume_entity: "number.o_sitter_volume",
      night_vision_entity: "select.o_sitter_night_vision",
      laser_call_entity: "select.o_sitter_laser_calling_pet_call",
      feeding_call_entity: "select.o_sitter_feeding_calling_pet_voice",

      // Security Switches
      microphone_entity: "switch.o_sitter_microphone",
      pet_tracking_entity: "switch.o_sitter_pet_tracking",
      display_pets_entity: "switch.o_sitter_display_pets",
      leftover_detection_entity: "switch.o_sitter_leftover_detection",
      light_entity: "switch.o_sitter_light",
      time_format_entity: "switch.o_sitter_time_format",
      private_mode_entity: "switch.o_sitter_private_mode",
      feed_lock_entity: "switch.o_sitter_feed_key_lock",

      // Advanced Settings
      play_time_entity: "number.o_sitter_play_time",
      reset_duration_entity: "number.o_sitter_reset_duration",
      timezone_offset_entity: "number.o_sitter_timezone_offset",

      // Diagnostics
      firmware_entity: "sensor.o_sitter_firmware_version",
      mac_address_entity: "sensor.o_sitter_mac_address",
      wifi_network_entity: "sensor.o_sitter_wifi_network",
      serial_number_entity: "sensor.o_sitter_serial_number",
      uuid_entity: "sensor.o_sitter_uuid",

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

  _switchTab(tab) {
    this._activeTab = tab;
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

  _renderStatusRow() {
    const c = this.config;
    const hass = this._hass;
    const battery = hass?.states?.[c.battery_entity]?.state ?? "--";
    const hopper = hass?.states?.[c.hopper_entity]?.state ?? "--";
    const power = hass?.states?.[c.power_entity]?.state ?? "--";

    return html`
      <div class="o_sitter-status-row">
        <div class="o_sitter-status-item">
          <ha-icon icon="mdi:battery"></ha-icon>
          <div class="o_sitter-status-label">
            <div class="o_sitter-status-label-text">Battery</div>
            <div class="o_sitter-status-value">${battery}</div>
          </div>
        </div>
        <div class="o_sitter-status-item">
          <ha-icon icon="mdi:silo"></ha-icon>
          <div class="o_sitter-status-label">
            <div class="o_sitter-status-label-text">Hopper</div>
            <div class="o_sitter-status-value">${hopper}</div>
          </div>
        </div>
        <div class="o_sitter-status-item">
          <ha-icon icon="mdi:power-plug"></ha-icon>
          <div class="o_sitter-status-label">
            <div class="o_sitter-status-label-text">Power</div>
            <div class="o_sitter-status-value">${power}</div>
          </div>
        </div>
      </div>
    `;
  }

  _renderControlPanel() {
    const c = this.config;
    const hass = this._hass;

    const dirs = [
      { icon: "mdi:arrow-up", top: "10%", left: "50%", def: "Up" },
      { icon: "mdi:arrow-right", top: "50%", left: "90%", def: "Right" },
      { icon: "mdi:arrow-down", top: "90%", left: "50%", def: "Down" },
      { icon: "mdi:arrow-left", top: "50%", left: "10%", def: "Left" },
    ];

    return html`
      ${this._renderCamera()}
      ${this._renderStatusRow()}

      <!-- PTZ Control -->
      <div class="o_sitter-section">
        <div class="o_sitter-section-title">
          <ha-icon icon="mdi:arrow-all"></ha-icon>
          Camera Control
        </div>
        <div class="o_sitter-joystick">
          ${dirs.map(
      (d) => html`
              <ha-icon
                icon=${d.icon}
                style="top:${d.top};left:${d.left}"
                @click=${() => this._call(c.ptz_entity, "select.select_option", { option: d.def })}
              ></ha-icon>
            `
    )}
          <ha-icon
            icon="mdi:stop-circle"
            style="top:50%;left:50%"
            @click=${() => this._call(c.ptz_stop_entity, "switch.turn_on")}
          ></ha-icon>
        </div>
      </div>

      <!-- Laser & Feeding -->
      <div class="o_sitter-section">
        <div class="o_sitter-section-title">
          <ha-icon icon="mdi:play-circle"></ha-icon>
          Play & Feed
        </div>

        ${c.laser_entity
        ? html`
                <div class="o_sitter-select-row">
                  <label>Laser Pattern</label>
                  ${this._renderEntityRow(c.laser_entity)}
                </div>
              `
        : ""
      }

        <div class="o_sitter-buttons">
          <button class="o_sitter-btn" @click=${() => this._call(c.add_food_entity, "number.set_value", { value: 1 })}>
            <ha-icon icon="mdi:food-drumstick"></ha-icon> Add 1
          </button>
          <button class="o_sitter-btn" @click=${() => this._call(c.add_food_entity, "number.set_value", { value: 2 })}>
            <ha-icon icon="mdi:food-drumstick"></ha-icon> Add 2
          </button>
          <button class="o_sitter-btn" @click=${() => this._call(c.add_food_entity, "number.set_value", { value: 4 })}>
            <ha-icon icon="mdi:food-drumstick"></ha-icon> Add 4
          </button>
          ${c.look_at_bowl_entity
        ? html`<button class="o_sitter-btn" @click=${() => this._call(c.look_at_bowl_entity, "button.press")}>
                  <ha-icon icon="mdi:camera-iris"></ha-icon> Look at Bowl
                </button>`
        : ""
      }
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="o_sitter-section">
        <div class="o_sitter-section-title">
          <ha-icon icon="mdi:lightning-bolt"></ha-icon>
          Quick Actions
        </div>
        <div class="o_sitter-buttons">
          ${c.calibrate_entity
        ? html`<button class="o_sitter-btn" @click=${() => this._call(c.calibrate_entity, "button.press")}>
                  <ha-icon icon="mdi:axis-arrow"></ha-icon> Calibrate
                </button>`
        : ""
      }
        </div>
      </div>
    `;
  }

  _renderCameraSettingsPanel() {
    const c = this.config;
    const hass = this._hass;

    return html`
      <!-- Night Vision -->
      ${c.night_vision_entity
        ? html`
              <div class="o_sitter-section">
                <div class="o_sitter-section-title">
                  <ha-icon icon="mdi:weather-night"></ha-icon>
                  Night Vision
                </div>
                ${this._renderEntityRow(c.night_vision_entity)}
              </div>
            `
        : ""
      }

      <!-- Laser Calling -->
      ${c.laser_call_entity
        ? html`
              <div class="o_sitter-section">
                <div class="o_sitter-section-title">
                  <ha-icon icon="mdi:bell-ring"></ha-icon>
                  Laser Call Sound
                </div>
                ${this._renderEntityRow(c.laser_call_entity)}
              </div>
            `
        : ""
      }

      <!-- Feeding Calling -->
      ${c.feeding_call_entity
        ? html`
              <div class="o_sitter-section">
                <div class="o_sitter-section-title">
                  <ha-icon icon="mdi:bullhorn"></ha-icon>
                  Feeding Call Sound
                </div>
                ${this._renderEntityRow(c.feeding_call_entity)}
              </div>
            `
        : ""
      }

      <!-- Volume Control -->
      ${c.volume_entity
        ? html`
              <div class="o_sitter-section">
                <div class="o_sitter-section-title">
                  <ha-icon icon="mdi:volume-high"></ha-icon>
                  Volume
                </div>
                ${this._renderEntityRow(c.volume_entity)}
              </div>
            `
        : ""
      }

      <!-- Laser Motion Track -->
      ${c.laser_entity
        ? html`
              <div class="o_sitter-section">
                <div class="o_sitter-section-title">
                  <ha-icon icon="mdi:laser-pointer"></ha-icon>
                  Laser Motion Track
                </div>
                ${this._renderEntityRow(c.laser_entity)}
              </div>
            `
        : ""
      }

      ${c.config_entities && c.config_entities.length > 0
        ? html`
              <div class="o_sitter-section">
                <div class="o_sitter-section-title">
                  <ha-icon icon="mdi:cog"></ha-icon>
                  Additional Settings
                </div>
                ${this._renderEntityList(c.config_entities)}
              </div>
            `
        : ""
      }
    `;
  }

  _renderSecurityPanel() {
    const c = this.config;

    return html`
      <!-- Microphone -->
      ${c.microphone_entity
        ? html`
              <div class="o_sitter-section">
                <div class="o_sitter-section-title">
                  <ha-icon icon="mdi:microphone"></ha-icon>
                  Microphone
                </div>
                ${this._renderEntityRow(c.microphone_entity)}
              </div>
            `
        : ""
      }

      <!-- Pet Tracking -->
      ${c.pet_tracking_entity
        ? html`
              <div class="o_sitter-section">
                <div class="o_sitter-section-title">
                  <ha-icon icon="mdi:motion-sensor"></ha-icon>
                  Automatic Pet Tracking
                </div>
                ${this._renderEntityRow(c.pet_tracking_entity)}
              </div>
            `
        : ""
      }

      <!-- Display Pets -->
      ${c.display_pets_entity
        ? html`
              <div class="o_sitter-section">
                <div class="o_sitter-section-title">
                  <ha-icon icon="mdi:eye"></ha-icon>
                  Display Detected Pets
                </div>
                ${this._renderEntityRow(c.display_pets_entity)}
              </div>
            `
        : ""
      }

      <!-- Private Mode -->
      ${c.private_mode_entity
        ? html`
              <div class="o_sitter-section">
                <div class="o_sitter-section-title">
                  <ha-icon icon="mdi:eye-off"></ha-icon>
                  Private Mode
                </div>
                ${this._renderEntityRow(c.private_mode_entity)}
              </div>
            `
        : ""
      }

      <!-- Feed Lock -->
      ${c.feed_lock_entity
        ? html`
              <div class="o_sitter-section">
                <div class="o_sitter-section-title">
                  <ha-icon icon="mdi:lock"></ha-icon>
                  Feed Key Lock
                </div>
                ${this._renderEntityRow(c.feed_lock_entity)}
              </div>
            `
        : ""
      }

      ${c.security_entities && c.security_entities.length > 0
        ? html`
              <div class="o_sitter-section">
                <div class="o_sitter-section-title">
                  <ha-icon icon="mdi:shield-account"></ha-icon>
                  Security Options
                </div>
                ${this._renderEntityList(c.security_entities)}
              </div>
            `
        : ""
      }
    `;
  }

  _renderDiagnosticsPanel() {
    const c = this.config;
    const hass = this._hass;

    return html`
      <!-- Device Status -->
      <div class="o_sitter-section">
        <div class="o_sitter-section-title">
          <ha-icon icon="mdi:information"></ha-icon>
          Device Status
        </div>
        ${c.firmware_entity ? this._renderEntityRow(c.firmware_entity) : ""}
        ${c.mac_address_entity ? this._renderEntityRow(c.mac_address_entity) : ""}
        ${c.uuid_entity ? this._renderEntityRow(c.uuid_entity) : ""}
        ${c.wifi_network_entity ? this._renderEntityRow(c.wifi_network_entity) : ""}
        ${c.serial_number_entity ? this._renderEntityRow(c.serial_number_entity) : ""}
      </div>

      <!-- Advanced Settings -->
      ${c.play_time_entity || c.reset_duration_entity || c.timezone_offset_entity
        ? html`
              <div class="o_sitter-section">
                <div class="o_sitter-section-title">
                  <ha-icon icon="mdi:tune"></ha-icon>
                  Advanced Settings
                </div>
                ${c.play_time_entity ? this._renderEntityRow(c.play_time_entity) : ""}
                ${c.reset_duration_entity ? this._renderEntityRow(c.reset_duration_entity) : ""}
                ${c.timezone_offset_entity ? this._renderEntityRow(c.timezone_offset_entity) : ""}
              </div>
            `
        : ""
      }

      <!-- Misc Settings -->
      ${c.leftover_detection_entity || c.light_entity || c.time_format_entity
        ? html`
              <div class="o_sitter-section">
                <div class="o_sitter-section-title">
                  <ha-icon icon="mdi:cog-outline"></ha-icon>
                  Device Settings
                </div>
                ${c.leftover_detection_entity ? this._renderEntityRow(c.leftover_detection_entity) : ""}
                ${c.light_entity ? this._renderEntityRow(c.light_entity) : ""}
                ${c.time_format_entity ? this._renderEntityRow(c.time_format_entity) : ""}
              </div>
            `
        : ""
      }

      ${c.diagnostic_entities && c.diagnostic_entities.length > 0
        ? html`
              <div class="o_sitter-section">
                <div class="o_sitter-section-title">
                  <ha-icon icon="mdi:stethoscope"></ha-icon>
                  Diagnostics
                </div>
                ${this._renderEntityList(c.diagnostic_entities)}
              </div>
            `
        : ""
      }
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
    const c = this.config;

    const tabs = [
      { key: "control", label: "Control", icon: "mdi:play-circle" },
      { key: "config", label: "Configuration", icon: "mdi:list-settings" },
      { key: "security", label: "Security", icon: "mdi:shield-account" },
      { key: "diag", label: "Diagnostics", icon: "mdi:stethoscope" },
    ];

    return html`
      <ha-card .header=${c.title || "O Sitter"}>
        <div class="o_sitter-wrap">
          <div class="o_sitter-tabs">
            ${tabs.map(
      (t) => html`
                <div
                  class="o_sitter-tab ${this._activeTab === t.key ? "active" : ""}"
                  @click=${() => this._switchTab(t.key)}
                  title=${t.label}
                >
                  ${t.label}
                </div>
              `
    )}
          </div>

          <div class="o_sitter-panel ${this._activeTab === "control" ? "active" : ""}">
            ${this._renderControlPanel()}
          </div>

          <div class="o_sitter-panel ${this._activeTab === "config" ? "active" : ""}">
            ${this._renderCameraSettingsPanel()}
          </div>

          <div class="o_sitter-panel ${this._activeTab === "security" ? "active" : ""}">
            ${this._renderSecurityPanel()}
          </div>

          <div class="o_sitter-panel ${this._activeTab === "diag" ? "active" : ""}">
            ${this._renderDiagnosticsPanel()}
          </div>
        </div>
      </ha-card>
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
      { key: "camera_entity", label: "Camera Entity", type: "text" },

      { section: "Control Tab - Camera" },
      { key: "ptz_entity", label: "PTZ Direction Select Entity", type: "text" },
      { key: "ptz_stop_entity", label: "PTZ Stop Switch Entity", type: "text" },
      { key: "night_vision_entity", label: "Night Vision Select Entity", type: "text" },

      { section: "Control Tab - Play & Feed" },
      { key: "laser_entity", label: "Laser Pattern Number Entity", type: "text" },
      { key: "add_food_entity", label: "Add Food Number Entity", type: "text" },
      { key: "look_at_bowl_entity", label: "Look at Bowl Button Entity", type: "text" },
      { key: "calibrate_entity", label: "Calibrate Gimbal Button Entity", type: "text" },

      { section: "Status Row" },
      { key: "battery_entity", label: "Battery Status Entity", type: "text" },
      { key: "hopper_entity", label: "Hopper Status Entity", type: "text" },
      { key: "power_entity", label: "Power Source Entity", type: "text" },

      { section: "Camera & Feeding Tab" },
      { key: "volume_entity", label: "Volume Number Entity", type: "text" },
      { key: "laser_call_entity", label: "Laser Call Sound Select Entity", type: "text" },
      { key: "feeding_call_entity", label: "Feeding Call Sound Select Entity", type: "text" },
      { key: "config_entities", label: "Additional Entities (one per line)", type: "list" },

      { section: "Security Tab" },
      { key: "microphone_entity", label: "Microphone Switch Entity", type: "text" },
      { key: "pet_tracking_entity", label: "Pet Tracking Switch Entity", type: "text" },
      { key: "display_pets_entity", label: "Display Detected Pets Switch Entity", type: "text" },
      { key: "leftover_detection_entity", label: "Leftover Detection Switch Entity", type: "text" },
      { key: "light_entity", label: "Light/LED Switch Entity", type: "text" },
      { key: "time_format_entity", label: "Time Format Switch Entity", type: "text" },
      { key: "private_mode_entity", label: "Private Mode Switch Entity", type: "text" },
      { key: "feed_lock_entity", label: "Feed Key Lock Switch Entity", type: "text" },
      { key: "security_entities", label: "Additional Entities (one per line)", type: "list" },

      { section: "Diagnostics Tab" },
      { key: "firmware_entity", label: "Firmware Version Sensor Entity", type: "text" },
      { key: "mac_address_entity", label: "MAC Address Sensor Entity", type: "text" },
      { key: "wifi_network_entity", label: "WiFi Network Sensor Entity", type: "text" },
      { key: "serial_number_entity", label: "Serial Number Sensor Entity", type: "text" },
      { key: "uuid_entity", label: "UUID Sensor Entity", type: "text" },
      { key: "play_time_entity", label: "Laser Pet Summon Duration Entity", type: "text" },
      { key: "reset_duration_entity", label: "Device Reset Duration Entity", type: "text" },
      { key: "timezone_offset_entity", label: "Timezone Offset Entity", type: "text" },
      { key: "diagnostic_entities", label: "Additional Entities (one per line)", type: "list" },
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