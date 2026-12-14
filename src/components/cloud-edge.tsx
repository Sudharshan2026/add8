import type { ReactElement } from "react";

// Paper scallops along one edge of a Craving Blue section (DESIGN.md: "Cloud edge").
const CLOUD_PATH =
  "M0 21Q10 2 28 14Q43-6 61 13Q78 0 92 17Q110-4 128 13Q148-5 164 15Q181 0 198 15Q216-4 235 13Q254-5 272 15Q293-2 306 14Q313 9 320 12V32H0Z";

/** Paper cloud strip. By default the paper sits below the scallops; `flip` hangs it from the top. */
export function CloudEdge({
  className,
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}): ReactElement {
  return (
    <svg
      viewBox="0 0 320 32"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
      style={flip ? { transform: "scaleY(-1)" } : undefined}
    >
      <path d={CLOUD_PATH} fill="#FAF8F0" />
    </svg>
  );
}
