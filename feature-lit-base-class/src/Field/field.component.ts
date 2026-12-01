import { html } from "lit";
import { property, state } from "lit/decorators.js";
import componentStyles from "../internal/component.styles.js";
import AcmeFormElement from "../internal/form-element.js";
import { SlotController } from "../internal/slot-controller.js";
import styles from "./field.styles.js";

/**
 * A field pairs a label with a single-line text input and its validation
 * message. Use it wherever a form asks for one short answer — a name, an email
 * address, a search term. For a longer answer use Textarea, and for a choice
 * between fixed options use Select, so the control matches the shape of the
 * answer.
 *
 * @slot - Help text rendered under the input.
 * @slot suffix - Rendered at the end of the input, for a unit or an icon.
 * @fires changed - Fires when the value is committed.
 * @csspart input - The underlying input element.
 */
export default class Field extends AcmeFormElement {
  static styles = [componentStyles, styles];

  /** The label shown above the input, and its accessible name. */
  @property() label = "";

  /** The text the input holds. */
  @property() value = "";

  /** Placeholder shown while the input is empty. */
  @property() placeholder = "";

  /** The message shown when the value fails validation. */
  @property({ attribute: "validation-message" }) validationMessage = "";

  @state() private _touched = false;

  private readonly slots = new SlotController(this);

  render() {
    return html`
      <div class="field${this.slots.test("suffix") ? " has-suffix" : ""}">
        <label for="control">${this.label}</label>
        <input
          id="control"
          part="input"
          class="input${this._touched && this.validationMessage !== "" ? " invalid" : ""}"
          type="text"
          .value=${this.value}
          placeholder=${this.placeholder}
          ?disabled=${this.disabled}
          aria-describedby="message"
          aria-invalid=${this.validationMessage !== ""}
          @input=${this._handleInput}
          @blur=${this._handleBlur}
        />
        <slot name="suffix"></slot>
        <span id="message">${this.validationMessage}</span>
        <slot></slot>
      </div>
    `;
  }

  private _handleInput(event: Event): void {
    this.value = (event.target as HTMLInputElement).value;
    this.emit("changed", this.value);
  }

  private _handleBlur(): void {
    this._touched = true;
  }
}
