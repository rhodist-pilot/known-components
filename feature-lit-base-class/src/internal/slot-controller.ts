import { css } from "lit";

/** A helper's own base, which is not an element of any kind. */
class Controller {
  protected readonly host: HTMLElement;

  constructor(host: HTMLElement) {
    this.host = host;
  }
}

/**
 * Reports which slots a host has content in.
 *
 * Here to be *not* found. It imports Lit and extends a class, which is the
 * shape detection now looks at, and the class it extends reaches nothing — so
 * resolving the superclass has to come back empty rather than guess.
 */
export class SlotController extends Controller {
  static readonly hiddenSlot = css`
    ::slotted([hidden]) {
      display: none;
    }
  `;

  test(name: string): boolean {
    return this.host.querySelector(`[slot="${name}"]`) !== null;
  }
}
