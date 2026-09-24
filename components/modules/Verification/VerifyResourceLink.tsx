import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";

import { classNames } from "libs/styles";
import { buildVerifierUrl } from "libs/verification";

/**
 * External link to the web verifier, prefilled for the given account id or note id.
 * Verification itself happens on the verification service; results show up here
 * once the explorer re-reads the registry.
 */
export function VerifyResourceLink({
  resourceId,
  label,
  variant = "primary",
}: {
  resourceId: string;
  label: string;
  variant?: "primary" | "subtle";
}) {
  const variantClassNames =
    variant === "primary"
      ? "px-3 py-1.5 rounded-lg bg-brand-500/10 text-brand-500 ring-1 ring-inset ring-brand-500/20 hover:bg-brand-500/20 text-[11px] font-bold uppercase tracking-wider"
      : "text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-brand-500 dark:hover:text-brand-500 underline-offset-2 hover:underline";

  return (
    <a
      data-testid="verify-resource-link"
      href={buildVerifierUrl(resourceId)}
      target="_blank"
      rel="noopener noreferrer"
      className={classNames(
        "inline-flex items-center gap-x-1.5 transition-colors whitespace-nowrap",
        variantClassNames
      )}
    >
      <span>{label}</span>
      <ArrowTopRightOnSquareIcon className="h-3.5 w-3.5" aria-hidden="true" />
    </a>
  );
}
