import type { ReactElement } from "react";
import type { EssentialKey } from "./product-data";

const paths: Record<EssentialKey, ReactElement> = {
  nutrition: (
    <>
      <path d="M3.5 12.5h17c-.4 4.4-3.9 7.5-8.5 7.5s-8.1-3.1-8.5-7.5Z" />
      <path d="M12 12.5c0-3.6 2.4-6.6 6-7-.2 3.6-2.6 6.3-6 7Z" />
      <path d="M9.5 12.5c-.3-2-1.6-3.4-3.6-3.8" />
    </>
  ),
  growth: (
    <>
      <path d="M12 21v-9" />
      <path d="M12 12c0-4 2.8-7 7-7.2-.1 4.1-3 7.1-7 7.2Z" />
      <path d="M12 15c0-3-2.2-5.4-5.6-5.6.1 3.3 2.4 5.5 5.6 5.6Z" />
      <path d="M7 21h10" />
    </>
  ),
  immunity: (
    <>
      <path d="M12 3.2 19 6v5.2c0 4.4-2.9 8-7 9.6-4.1-1.6-7-5.2-7-9.6V6l7-2.8Z" />
      <path d="m9 12 2.2 2.2L15.2 10" />
    </>
  ),
  energy: <path d="M13.5 2.8 5.8 13.2h5.6l-1 8 7.8-10.6h-5.6l.9-7.8Z" />,
  learning: (
    <>
      <path d="M3.5 5.5c3-.9 5.8-.6 8.5 1.2v13c-2.7-1.8-5.5-2.1-8.5-1.2v-13Z" />
      <path d="M20.5 5.5c-3-.9-5.8-.6-8.5 1.2v13c2.7-1.8 5.5-2.1 8.5-1.2v-13Z" />
    </>
  ),
  happiness: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M8.2 13.6c1 1.8 2.3 2.7 3.8 2.7s2.8-.9 3.8-2.7" />
      <path d="M9 9.6v.4M15 9.6v.4" />
    </>
  ),
  care: (
    <path d="M12 19.8s-7.2-4.3-8.4-9C2.8 7.6 5 5 7.7 5c1.8 0 3.2 1 4.3 2.6C13.1 6 14.5 5 16.3 5c2.7 0 4.9 2.6 4.1 5.8-1.2 4.7-8.4 9-8.4 9Z" />
  ),
};

/** Hand-drawn line icon for one of the 7 essentials, coloured with currentColor. */
export function EssentialIcon({
  id,
  className,
}: {
  id: EssentialKey;
  className?: string;
}): ReactElement {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[id]}
    </svg>
  );
}
