import { TabList, TabPanel, Tabs } from "./Tabs.js";
import { attachParts } from "../install.js";

/**
 * The compound export.
 *
 * `attachParts` is this design system's own helper, and that is the point: a
 * reader that recognised `Object.assign` by name would find nothing here, and
 * Element Plus spells the same thing `withInstall`. The question is not what
 * the helper is called — it is whether the thing exported under the component's
 * name was built from a bag of components.
 *
 * It also sits one directory above `Tabs.ts`, which is where a Vue library
 * writes its compound export. Reading only the component's own file finds
 * nothing at all.
 */
export const AcmeTabs = attachParts(Tabs, {
  TabList,
  TabPanel,
});

export { TabList, TabPanel };
