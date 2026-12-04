// src/elements/index.ts
// Public component surface for the umi-widgets package.
import type { UmiClock } from "./umi-clock";
import type { UmiDemoWorldMap } from "./umi-demo-world-map";
import type { UmiDemoBouncingClock } from "./umi-demo-bouncing-clock";
import type { UmiReadout } from "./umi-readout";
import type { UmiLocation } from "./umi-location";
import type { UmiOption, UmiOptionsMenu } from "./umi-options-menu";
import type { UmiTimeExplorer } from "./umi-time-explorer";
import type { UmiTimeline, UmiTimelineRow } from "./umi-timeline";
import type { UmiTimestamp } from "./umi-timestamp";
import type { UmiTimezones } from "./umi-timezones";
import type { UmiTip } from "./umi-tip";
import type { UmiTipRotator } from "./umi-tip-rotator";
import type { UmiWorldMap } from "./umi-world-map";

export * from "./umi-clock";
export * from "./umi-demo-world-map";
export * from "./umi-demo-bouncing-clock";
export * from "./umi-readout";
export * from "./umi-location";
export * from "./umi-options-menu";
export * from "./umi-time-explorer";
export * from "./umi-timeline";
export * from "./umi-timestamp";
export * from "./umi-timezones";
export * from "./umi-tip";
export * from "./umi-tip-rotator";
export * from "./umi-world-map";

/**
 * Mapping of custom element tag names to their corresponding element classes.
 *
 * Consumers can augment `HTMLElementTagNameMap` in their own project if desired:
 * ```ts
 * declare global {
 *   interface HTMLElementTagNameMap extends UmiElementTagNameMap {}
 * }
 * ```
 */
export interface UmiElementTagNameMap {
  "umi-clock": UmiClock;
  "umi-demo-bouncing-clock": UmiDemoBouncingClock;
  "umi-demo-world-map": UmiDemoWorldMap;
  "umi-location": UmiLocation;
  "umi-option": UmiOption;
  "umi-options-menu": UmiOptionsMenu;
  "umi-readout": UmiReadout;
  "umi-time-explorer": UmiTimeExplorer;
  "umi-timeline": UmiTimeline;
  "umi-timeline-row": UmiTimelineRow;
  "umi-timestamp": UmiTimestamp;
  "umi-timezones": UmiTimezones;
  "umi-tip": UmiTip;
  "umi-tip-rotator": UmiTipRotator;
  "umi-world-map": UmiWorldMap;
}
