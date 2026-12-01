# Tabs

Tabs put several panels in one place and show one at a time. The parent owns
which panel is open; everything else is composed by the consumer.

## When to use

Use Tabs when the panels are alternatives — a reader wants one of them, not all
of them — and when they are peers rather than steps in an order.

## When not to use

Do not use Tabs for a sequence the reader must work through; that is a wizard,
and hiding step three behind a tab invites skipping it. Do not use Tabs to hide
content a reader needs while reading the rest of the page.

## Examples

```vue
<AcmeTabs label="Account settings">
  <TabList label="Account settings">
    <button role="tab">Profile</button>
    <button role="tab">Billing</button>
  </TabList>
  <TabPanel id="profile"><ProfileForm /></TabPanel>
  <TabPanel id="billing"><BillingForm /></TabPanel>
</AcmeTabs>
```

```vue
<!-- The parts are attached to the parent too. -->
<AcmeTabs label="Reports" initial="weekly">
  <AcmeTabs.TabList label="Reports">
    <button role="tab">Weekly</button>
  </AcmeTabs.TabList>
  <AcmeTabs.TabPanel id="weekly"><WeeklyReport /></AcmeTabs.TabPanel>
</AcmeTabs>
```

## Composition

`TabList` and `TabPanel` are separate components rather than props, because the
markup between a tab and its panel belongs to whoever is using Tabs. They are
exported on their own and attached to `AcmeTabs`, so both `TabPanel` and
`AcmeTabs.TabPanel` resolve to the same component.

## Accessibility

The list carries `role="tablist"` and takes a label, and each panel carries
`role="tabpanel"` and the id its tab points at. The controls themselves are the
consumer's, so the `aria-controls` and `aria-selected` that tie the two together
are written where the buttons are.
