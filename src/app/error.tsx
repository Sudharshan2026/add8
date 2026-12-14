"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  StatusPage,
  primaryActionClass,
  secondaryActionClass,
} from "../components/status-page";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Page failed to render", error);
  }, [error]);

  return (
    <StatusPage
      code="Oops"
      title="Something spilled"
      body="This page hit a problem while loading. Try again, or head back home."
      actions={
        <>
          <button type="button" onClick={retry} className={primaryActionClass}>
            Try again
          </button>
          <Link href="/" className={secondaryActionClass}>
            Back to home
          </Link>
        </>
      }
    />
  );
}
