import { getCurrentInstance } from "vue";

/**
 * Register a component's render function instead of returning it.
 *
 * A library ends up with a helper like this one as soon as `setup` has anything
 * to return besides its markup — vuetify's is `useRender`, and every one of its
 * components uses it. Deliberately **not** named `useRender` here: the adapter
 * finds a render function by its shape, and a fixture that shared the name
 * would not prove that.
 */
export function bindRender(render: () => unknown): void {
  const instance = getCurrentInstance() as { render?: () => unknown } | null;
  if (instance !== null) instance.render = render;
}
