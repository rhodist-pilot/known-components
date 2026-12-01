# Toast

A toast announces something that has already happened, without interrupting
what the reader is doing. Use it for confirmations and for recoverable errors
that do not need a decision.

## When to use

Use Toast for the result of an action the reader took — saved, copied, sent —
where the outcome matters but the reader does not need to acknowledge it.

## When not to use

Do not use Toast for anything the reader must act on before continuing; a
dialog is the right shape for that, because a toast can expire unread. Do not
use it to report a validation error on a field — put that beside the field.

## Examples

```vue
<Toast message="Changes saved." />
```

```vue
<!-- The success tone. -->
<Toast tone="success" message="Invitation sent." />
```

```vue
<!-- The danger tone, which stays until dismissed. -->
<Toast tone="danger" message="Could not reach the server." :duration="0" />
```

```vue
<!-- With an action in the slot. -->
<Toast message="Draft discarded.">
  <template #action>
    <button @click="restore">Undo</button>
  </template>
</Toast>
```

## Accessibility

The toast carries `role="status"` and `aria-live="polite"`, so a screen reader
announces it at the next natural pause rather than interrupting. The dismiss
button has an accessible name of its own, because `×` is not one.

A toast that expires on a timer is unreadable to anyone who needs longer than
the timer allows. Set `:duration="0"` for anything the reader may need to read
twice, and keep `dismissible` on so there is a way out.
