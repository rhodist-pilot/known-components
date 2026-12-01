/**
 * A toggle switches a single setting on or off, taking effect immediately. Use
 * it where a change needs no confirmation; use a Checkbox where the change is
 * part of a form the user submits, and a Button where the action is one-off
 * rather than a persistent state.
 *
 * The whole control is the host element: there is no `<button>` in the shadow
 * tree to carry the role, because the thing a consumer writes — `<acme-toggle>`
 * — is the thing that should be the switch. Its semantics are declared through
 * `ElementInternals`, which sets a default the page can still override.
 *
 * @fires changed - Fires when the setting is switched on or off.
 * @csspart track - The switch track, for a consumer restyling the control.
 * @csspart thumb - The moving thumb inside the track.
 */
export class Toggle extends HTMLElement {
  static readonly observedAttributes = ["checked", "disabled", "label"];

  readonly #root: ShadowRoot;
  readonly #internals: ElementInternals;

  constructor() {
    super();
    this.#root = this.attachShadow({ mode: "open" });
    this.#internals = this.attachInternals();

    this.#internals.role = "switch";
    this.setAttribute("tabindex", "0");

    this.addEventListener("click", this.#toggle);
    this.addEventListener("keydown", this.#handleKeydown);
  }

  /** Whether the setting is on. */
  get checked(): boolean {
    return this.hasAttribute("checked");
  }

  set checked(value: boolean) {
    this.toggleAttribute("checked", value);
  }

  /** Prevents interaction and dims the toggle. */
  get disabled(): boolean {
    return this.hasAttribute("disabled");
  }

  set disabled(value: boolean) {
    this.toggleAttribute("disabled", value);
  }

  /** Accessible name, when nothing beside the toggle labels it. */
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

  #toggle = (): void => {
    if (this.disabled) return;
    this.checked = !this.checked;
    this.dispatchEvent(new CustomEvent("changed", { detail: this.checked, bubbles: true }));
  };

  #handleKeydown = (event: KeyboardEvent): void => {
    if (event.key === "Enter" || event.key === " ") this.#toggle();
  };

  #render(): void {
    // The host's own accessibility, refreshed whenever an attribute changes.
    // `ElementInternals` carries the state so it stays out of the page's
    // attribute surface, where a consumer could contradict it by accident.
    this.#internals.ariaChecked = String(this.checked);
    this.#internals.ariaDisabled = String(this.disabled);
    this.#internals.ariaLabel = this.label;

    this.#root.innerHTML = `
      <style>
        :host {
          display: inline-block;
          cursor: pointer;
        }

        .track {
          display: inline-flex;
          align-items: center;

          background-color: var(--color-surface-raised, #f3f4f6);
          border-radius: var(--radius-full, 9999px);
          border-width: var(--border-width-none, 0);

          inline-size: var(--size-toggle-track, 2.5rem);
          block-size: var(--size-toggle-thumb, 1.25rem);
          padding-inline-start: var(--space-1, 0.25rem);
          padding-inline-end: var(--space-1, 0.25rem);

          transition: var(--motion-duration-fast, 120ms);
        }

        .on {
          background-color: var(--color-action-primary, #1d4ed8);
          color: var(--color-text-inverse, #ffffff);
        }

        .thumb {
          background-color: var(--color-surface-default, #ffffff);
          border-radius: var(--radius-full, 9999px);
          inline-size: var(--size-toggle-thumb, 1.25rem);
          block-size: var(--size-toggle-thumb, 1.25rem);
        }

        @media (prefers-reduced-motion: reduce) {
          .track {
            transition: none;
          }
        }
      </style>
      <span part="track" class="track${this.checked ? " on" : ""}">
        <span part="thumb" class="thumb"></span>
      </span>
    `;
  }
}

customElements.define("acme-toggle", Toggle);

declare global {
  interface HTMLElementTagNameMap {
    "acme-toggle": Toggle;
  }
}
