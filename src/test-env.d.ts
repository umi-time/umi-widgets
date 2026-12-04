import type { UmiElementTagNameMap } from "./elements";

declare global {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface HTMLElementTagNameMap extends UmiElementTagNameMap {}
}
