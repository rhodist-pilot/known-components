import { ChangeDetectionStrategy, Component, input, model } from "@angular/core";

/**
 * A toggle switches a single setting on or off, taking effect immediately. Use
 * it where a change needs no confirmation; use a Checkbox where the change is
 * part of a form the user submits, and a Button where the action is one-off
 * rather than a persistent state.
 */
@Component({
  selector: "acme-toggle",
  standalone: true,
  templateUrl: "./toggle.component.html",
  styleUrls: ["./toggle.component.css"],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: "switch",
    class: "toggle",
    "[attr.aria-checked]": "checked()",
    "[attr.aria-disabled]": "disabled() || null",
    "[attr.aria-label]": "label() || null",
    "[attr.tabindex]": "disabled() ? -1 : 0",
    "[class.is-on]": "checked()",
    "[class.is-disabled]": "disabled()",
    "(click)": "toggle()",
    "(keydown.enter)": "toggle()",
    "(keydown.space)": "toggle()",
  },
})
export class ToggleComponent {
  /** Whether the setting is on. Two-way bindable. */
  readonly checked = model(false);

  /** Prevents interaction and dims the toggle. */
  readonly disabled = input(false);

  /** Accessible name, when nothing beside the toggle labels it. */
  readonly label = input("");

  protected toggle(): void {
    if (this.disabled()) return;
    this.checked.set(!this.checked());
  }
}
