import clsx from "clsx";

export interface PriceTagProps {
  /** Amount in minor units, so no floating point reaches the display. */
  amountInCents: number;
  /** ISO 4217 currency code. */
  currency?: string;
  /** Struck-through original price, when the item is discounted. */
  wasInCents?: number;
  /** Additional class names applied to the root element. */
  className?: string;
}

/**
 * A price tag renders a monetary amount for a product, with an optional
 * struck-through original price when the item is on offer. Use it anywhere a
 * price is shown to a shopper so that rounding and currency formatting stay
 * consistent across the storefront.
 */
export function PriceTag({
  amountInCents,
  currency = "USD",
  wasInCents,
  className,
}: PriceTagProps) {
  const format = (cents: number): string =>
    new Intl.NumberFormat("en", { style: "currency", currency }).format(cents / 100);

  return (
    <p className={clsx("price-tag", className)}>
      {wasInCents !== undefined ? <s aria-label="Original price">{format(wasInCents)}</s> : null}
      <span>{format(amountInCents)}</span>
    </p>
  );
}
