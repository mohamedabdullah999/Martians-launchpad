import { NetworkCanvas } from "./NetworkCanvas";

/**
 * Starry background for the whole page: one fixed, full-screen canvas behind
 * every section (sections are transparent or lightly tinted). Heroes, the
 * application band and the footer draw their own denser network on top.
 */
export function SiteBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <NetworkCanvas variant="calm" surface="page" />
    </div>
  );
}
