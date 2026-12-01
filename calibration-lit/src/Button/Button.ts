import { LitElement, css, html } from "lit";
import { customElement, property, state } from "lit/decorators.js";

type ButtonVariant = "primary" | "secondary" | "ghost";

/**
 * A button triggers an action or event. Use it for operations the user performs
 * in place, such as submitting a form, opening a dialog, or confirming a
 * destructive action. For navigation between pages, use a Link instead so the
 * browser's own affordances continue to work.
 *
 * @slot - Button content.
 * @slot icon - Rendered before the label.
 * @fires clicked - Fires when the button is activated by pointer or keyboard.
 * @csspart button - The underlying button element.
 */
@customElement("acme-button")
export class Button extends LitElement {
  static styles = css`
    .button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-2, 0.5rem);

      background-color: var(--color-action-primary, #1d4ed8);
      color: var(--color-text-inverse, #ffffff);
      padding-inline-start: var(--space-3, 0.75rem);
      padding-inline-end: var(--space-3, 0.75rem);
      padding-top: var(--space-2, 0.5rem);
      padding-bottom: var(--space-2, 0.5rem);

      font-family: var(--font-family-body, system-ui);
      font-size: var(--font-size-body, 0.875rem);
      font-weight: var(--font-weight-medium, 500);
      line-height: var(--line-height-body, 1.25);

      border-radius: var(--radius-md, 6px);
      border-width: var(--border-width-none, 0);
      box-shadow: var(--elevation-1, 0 1px 2px rgb(0 0 0 / 0.06));

      overflow: hidden;
      text-overflow: ellipsis;
      transition: var(--motion-duration-fast, 120ms);
    }

    .secondary {
      background-color: var(--color-surface-raised, #f3f4f6);
      color: var(--color-text-primary, #111827);
    }

    .ghost {
      background-color: var(--color-surface-transparent, rgb(0 0 0 / 0));
      color: var(--color-text-primary, #111827);
    }

    .spinner {
      inline-size: var(--size-icon-sm, 1rem);
      block-size: var(--size-icon-sm, 1rem);
    }

    @media (prefers-reduced-motion: reduce) {
      .button {
        transition: none;
      }
    }
  `;

  /** Visual emphasis of the button. */
  @property({ type: String, reflect: true }) variant: ButtonVariant = "primary";

  /** Prevents interaction and dims the button. */
  @property({ type: Boolean, reflect: true }) disabled = false;

  /** Shows a pending indicator and blocks further activation. */
  @property({ type: Boolean, reflect: true }) loading = false;

  /** Accessible name, when the button has no visible text of its own. */
  @property({ type: String }) label = "";

  @state() private _pressed = false;

  render() {
    return html`
      <button
        type="button"
        part="button"
        class="button${this.variant === "secondary" ? " secondary" : ""}${
          this.variant === "ghost" ? " ghost" : ""
        }"
        ?disabled=${this.disabled || this.loading}
        aria-busy=${this.loading}
        aria-label=${this.label}
        aria-pressed=${this._pressed}
        @click=${this._handleClick}
        @keydown=${this._handleKeydown}
      >
        ${this.loading ? html`<span class="spinner" aria-hidden="true"></span>` : ""}
        <slot name="icon"></slot>
        <slot></slot>
      </button>
    `;
  }

  private _handleClick(event: MouseEvent): void {
    if (this.disabled || this.loading) return;
    this._pressed = true;
    this.dispatchEvent(new CustomEvent("clicked", { detail: event, bubbles: true }));
  }

  private _handleKeydown(event: KeyboardEvent): void {
    if (event.key === "Enter" || event.key === " ") {
      this._pressed = true;
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "acme-button": Button;
  }
}
