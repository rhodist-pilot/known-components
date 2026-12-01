import type { Component } from "vue";

/**
 * Attach a component's parts to it, so `Tabs.TabList` resolves.
 *
 * Every Vue design system has one of these and no two call it the same thing —
 * Element Plus's is `withInstall`. A reader that recognises the helper by name
 * is permanently one library behind.
 */
export function attachParts<Main extends Component, Parts extends Record<string, Component>>(
  main: Main,
  parts: Parts,
): Main & Parts {
  return Object.assign(main, parts);
}
