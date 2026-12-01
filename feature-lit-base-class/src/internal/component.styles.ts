import { css } from "lit";

/**
 * The reset every element in this design system carries.
 *
 * Shared rather than repeated, and named in each component's `static styles`
 * beside its own sheet — which is how a design system of any size writes it.
 */
export default css`
  :host {
    box-sizing: border-box;
    display: block;
  }

  :host([hidden]) {
    display: none;
  }
`;
