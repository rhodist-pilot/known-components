# DatePicker

Choose a single day, by typing it or by opening a calendar.

## When to use

- A date is a discrete choice rather than free text — a delivery date, a start
  date, a booking.
- Only some days are selectable and the set is known at runtime. Pass
  `loadAvailability` and the calendar will ask.
- The value needs to submit with a surrounding form.

## When not to use

- A range of dates. Use `DateRangePicker`, which coordinates two values and
  knows that the end cannot precede the start.
- A date and a time together. Use `DateTimePicker`.
- A month or a year on its own. A calendar grid implies day-level precision and
  invites a click that means nothing.
- Somewhere the user knows the date exactly and types faster than they click.
  A plain `<input type="date">` is less to learn.

## Examples

### Default

```tsx
<DatePicker name="starts" label="Start date" />
```

### Controlled

```tsx
const [date, setDate] = useState("2026-03-01");

<DatePicker name="starts" label="Start date" value={date} onChange={setDate} />;
```

### Uncontrolled, inside a form

```tsx
<form onSubmit={handleSubmit}>
  <DatePicker name="starts" label="Start date" defaultValue="2026-03-01" />
  <button type="submit">Book</button>
</form>
```

### Loading

While `loadAvailability` is in flight the calendar says so rather than showing
every day as selectable and changing its mind.

```tsx
<DatePicker
  name="delivery"
  label="Delivery date"
  loadAvailability={(month, signal) => fetchSlots(month, { signal })}
/>
```

### Empty

When a month has no selectable days the calendar says so, rather than rendering
a grid of dead buttons.

### Error

If availability cannot be loaded the calendar still opens and explains why. A
failed lookup does not take the field with it.

### Disabled

```tsx
<DatePicker name="starts" label="Start date" disabled />
```

### Localized

```tsx
<DatePicker name="starts" label="Fecha de inicio" locale="es-ES" />
```

## Accessibility

- The calendar is a modal dialog: `role="dialog"`, `aria-modal`, and labelled by
  the field's own label.
- Opening it moves focus into the dialog; closing it returns focus to whatever
  had it before. Tab is confined to the dialog while it is open, so a keyboard
  user cannot wander behind it without knowing.
- Escape closes the calendar.
- Every day is a real `<button>`, so it is operable by keyboard without any
  handler of ours, and carries an `aria-label` with the full date — "14" alone
  is meaningless read aloud.
- Loading and error messages are announced: `role="status"` for progress,
  `role="alert"` for failure.
- The trigger is labelled with the field it belongs to, not just "calendar".

## Localization

The month heading and the day numbers are formatted with `Intl.DateTimeFormat`,
and the count of available dates is pluralized with `Intl.PluralRules`. Neither
is assembled by concatenation, because neither the word order nor the plural
category is the same in every language.
