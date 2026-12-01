import { ChangeDetectionStrategy, Component, input, output, signal } from "@angular/core";

/**
 * A button triggers an action or event. Use it for operations the user performs
 * in place, such as submitting a form, opening a dialog, or confirming a
 * destructive action. For navigation between pages, use a Link instead so the
 * browser's own affordances continue to work.
 */
@Component({
  selector: "acme-button",
  standalone: true,
  templateUrl: "./button.component.html",
  styleUrls: ["./button.component.css"],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  /** Visual emphasis of the button. */
  readonly variant = input<"primary" | "secondary" | "ghost">("primary");

  /** Prevents interaction and dims the button. */
  readonly disabled = input(false);

  /** Shows a pending indicator and blocks further activation. */
  readonly loading = input(false);

  /** Accessible name, when the button has no visible text of its own. */
  readonly label = input("");

  /** Fires when the button is activated by pointer or keyboard. */
  readonly clicked = output<MouseEvent>();

  protected readonly pressed = signal(false);

  protected onClick(event: MouseEvent): void {
    if (this.disabled() || this.loading()) return;
    this.pressed.set(true);
    this.clicked.emit(event);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === "Enter" || event.key === " ") this.pressed.set(true);
  }
}
