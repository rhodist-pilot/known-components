# Acme gauges

`Gauge` shows a value as a percentage of its range. `Meter` shows a reading
clamped to its range.

```tsx
<Gauge value={0.42} label="Disk" />
<Meter value={120} min={0} max={100} label="Load" />
```

## When to use

Use `Gauge` for a share of a whole, and `Meter` for a reading on a scale. Use
neither for progress through a task.
