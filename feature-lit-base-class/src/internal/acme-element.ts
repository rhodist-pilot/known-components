import { LitElement } from "lit";
import { property } from "lit/decorators.js";

/**
 * The base every element in this design system extends.
 *
 * This is where the shared behaviour lives — the localization attributes, the
 * event helper — and it is the only file in the package that names
 * `LitElement` at all.
 */
export default class AcmeElement extends LitElement {
  /** The text direction the element renders in. */
  @property() dir = "";

  /** Raise an event with this system's defaults. */
  emit(name: string, detail?: unknown): CustomEvent {
    const event = new CustomEvent(name, { bubbles: true, composed: true, detail });
    this.dispatchEvent(event);
    return event;
  }

  /** Register the element under a tag, once. */
  static define(name: string, constructor: CustomElementConstructor = this): void {
    if (customElements.get(name) === undefined) customElements.define(name, constructor);
  }
}
