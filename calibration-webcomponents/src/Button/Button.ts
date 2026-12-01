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
export class Button extends HTMLElement {
  static readonly observedAttributes = ["variant", "disabled", "loading", "label"];

  readonly #root: ShadowRoot;
  #pressed = false;

  constructor() {
    super();
    this.#root = this.attachShadow({ mode: "open" });
    // One listener on the host for each interaction, rather than one per
    // rendered element: an event raised inside the shadow tree bubbles out to
    // here, and a listener on the element itself needs no removing because the
    // two are collected together.
    this.addEventListener("click", this.#handleClick);
    this.addEventListener("keydown", this.#handleKeydown);
  }

  /** Visual emphasis of the button. */
  get variant(): ButtonVariant {
    return (this.getAttribute("variant") as ButtonVariant | null) ?? "primary";
  }

  set variant(value: ButtonVariant) {
    this.setAttribute("variant", value);
  }

  /** Prevents interaction and dims the button. */
  get disabled(): boolean {
    return this.hasAttribute("disabled");
  }

  set disabled(value: boolean) {
    this.toggleAttribute("disabled", value);
  }

  /** Shows a pending indicator and blocks further activation. */
  get loading(): boolean {
    return this.hasAttribute("loading");
  }

  set loading(value: boolean) {
    this.toggleAttribute("loading", value);
  }

  /** Accessible name, when the button has no visible text of its own. */
  get label(): string {
    return this.getAttribute("label") ?? "";
  }

  set label(value: string) {
    this.setAttribute("label", value);
  }

  connectedCallback(): void {
    this.#render();
  }

  attributeChangedCallback(): void {
    this.#render();
  }

  #handleClick = (event: MouseEvent): void => {
    if (this.disabled || this.loading) return;
    this.#pressed = true;
    this.#render();
    this.dispatchEvent(new CustomEvent("clicked", { detail: event, bubbles: true }));
  };

  #handleKeydown = (event: KeyboardEvent): void => {
    if (event.key === "Enter" || event.key === " ") {
      this.#pressed = true;
      this.#render();
    }
  };

  #render(): void {
    this.#root.innerHTML = `
      <style>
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
      </style>
      <button
        type="button"
        part="button"
        class="button${this.variant === "secondary" ? " secondary" : ""}${this.variant === "ghost" ? " ghost" : ""}"
        ${this.disabled || this.loading ? "disabled" : ""}
        aria-busy="${this.loading}"
        aria-label="${this.label}"
        aria-pressed="${this.#pressed}"
      >
        ${this.loading ? `<span class="spinner" aria-hidden="true"></span>` : ""}
        <slot name="icon"></slot>
        <slot></slot>
      </button>
    `;
  }
}

customElements.define("acme-button", Button);

declare global {
  interface HTMLElementTagNameMap {
    "acme-button": Button;
  }
}
