/**
 * The Toast interface, declared beside the component rather than inside it.
 *
 * This is the shape the fixture exists for. A Vue component of any size writes
 * `defineProps<ToastProps>()` and keeps `ToastProps` in a module the component
 * imports, so the interface can be exported to consumers and shared with the
 * composable that builds it. Reading only the component's own file reports a
 * component with no props at all.
 */
export interface ToastProps {
  /**
   * @description Which tone the toast is announced with.
   */
  tone?: "info" | "success" | "danger";
  /**
   * @description How long the toast stays on screen, in milliseconds.
   */
  duration?: number;
  /** The message body. Free prose rather than a tag, and both are read. */
  message: string;
  /**
   * @description Whether the reader can dismiss it before it expires.
   */
  dismissible?: boolean;
}

export type ToastTone = ToastProps["tone"];
