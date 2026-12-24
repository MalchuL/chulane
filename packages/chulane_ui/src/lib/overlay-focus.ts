/** Tracks the triggers an overlay can focus during its close callback. */
export const overlayFocusRestoration = new WeakSet<HTMLElement>();

/**
 * Suppress tooltips on a trigger while an overlay synchronously restores focus.
 * @param trigger The closing overlay's trigger, if it is still mounted.
 * @returns No value. Ordinary focus events are eligible again on the next microtask.
 */
export function markOverlayFocusRestoration(trigger: HTMLElement | null) {
  if (trigger) {
    overlayFocusRestoration.add(trigger);
    queueMicrotask(() => overlayFocusRestoration.delete(trigger));
  }
}
