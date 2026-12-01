import { property } from "lit/decorators.js";
import AcmeElement from "./acme-element.js";

/**
 * The base every form control in this design system extends.
 *
 * A second hop: this extends the element base, which extends `LitElement`, and
 * neither the word `LitElement` nor Lit's `@customElement` appears here.
 */
export default class AcmeFormElement extends AcmeElement {
  /** The name the control submits under. */
  @property() name = "";

  /** Whether the control refuses interaction. */
  @property({ type: Boolean, reflect: true }) disabled = false;

  /** Whether the control has a value the form will accept. */
  checkValidity(): boolean {
    return true;
  }
}
