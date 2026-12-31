import { ScrollRestoration } from "react-router";

/**
 * New pages open at the top; back/forward returns to the previous position.
 * Every full page load shares the key "default", so those fall back to the
 * path. Otherwise one page would inherit another page's scroll position.
 */
export function PageScroll() {
  return <ScrollRestoration getKey={({ key, pathname }) => (key === "default" ? pathname : key)} />;
}
