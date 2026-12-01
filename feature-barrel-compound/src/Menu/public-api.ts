/**
 * The compound's public surface, one module above the parts.
 *
 * Angular Material's `src/material/menu/` is this exactly: an `index.ts` that
 * is a bare `export *`, and a `public-api.ts` mixing named re-exports with
 * more `export *`. Neither module declares a component, which is the whole
 * point — the parts meet here and nowhere else.
 */
export { Menu } from "./Menu.js";
export * from "./MenuItem.js";
export { MenuTrigger } from "./MenuTrigger.js";
