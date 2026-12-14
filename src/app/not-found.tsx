import type { Metadata } from "next";
import Link from "next/link";
import {
  StatusPage,
  primaryActionClass,
  secondaryActionClass,
} from "../components/status-page";

// fallow-ignore-next-line unused-export
export const metadata: Metadata = {
  title: "Page not found — add8",
};

export default function NotFound() {
  return (
    <StatusPage
      code="404"
      title="This page wandered off"
      body="The link may be old or mistyped. Everything about add8 is on the home page."
      actions={
        <>
          <Link href="/" className={primaryActionClass}>
            Back to home
          </Link>
          <Link href="/#products" className={secondaryActionClass}>
            Shop the drink mix
          </Link>
        </>
      }
    />
  );
}
