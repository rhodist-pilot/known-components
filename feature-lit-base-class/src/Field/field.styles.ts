import { css } from "lit";

export default css`
  .field {
    display: flex;
    flex-direction: column;
    gap: var(--space-1, 0.25rem);

    font-family: var(--font-family-body, system-ui);
    font-size: var(--font-size-body, 0.875rem);
    line-height: var(--line-height-body, 1.25);
    color: var(--color-text-primary, #111827);
  }

  .input {
    padding-inline: var(--space-3, 0.75rem);
    padding-block: var(--space-2, 0.5rem);

    background-color: var(--color-surface-default, #ffffff);
    color: var(--color-text-primary, #111827);

    border-radius: var(--radius-md, 6px);
    border-width: var(--border-width-thin, 1px);
    border-color: var(--color-border-default, #d1d5db);
    transition: var(--motion-duration-fast, 120ms);
  }

  .invalid {
    border-color: var(--color-border-danger, #b91c1c);
  }

  @media (prefers-reduced-motion: reduce) {
    .input {
      transition: none;
    }
  }
`;
