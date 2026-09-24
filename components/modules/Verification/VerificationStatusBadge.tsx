import {
  CheckBadgeIcon,
  ExclamationTriangleIcon,
  QuestionMarkCircleIcon,
} from "@heroicons/react/24/solid";

import { TooltipWrapper } from "components/modules/Tooltip";
import { classNames } from "libs/styles";
import { VerificationStatus } from "libs/types";

export function VerificationStatusBadge({
  status,
  coveredProcedures,
  totalProcedures,
}: {
  status: VerificationStatus;
  coveredProcedures?: number | null;
  totalProcedures?: number | null;
}) {
  if (status === "UNKNOWN") {
    return null;
  }

  // DEVNOTE: we need the classNames here or else tailwind will not pick it up
  let colorClassNames =
    "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100";
  let label = "Unverified";
  let tooltipMessage =
    "None of the account code belongs to a known standard or verified component.";
  let Icon = QuestionMarkCircleIcon;

  if (status === "VERIFIED") {
    colorClassNames =
      "bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100";
    label = "Verified";
    tooltipMessage =
      "Every procedure of the code belongs to a known standard or verified component.";
    Icon = CheckBadgeIcon;
  } else if (status === "PARTIAL") {
    colorClassNames =
      "bg-amber-100 text-amber-800 dark:bg-amber-800 dark:text-amber-100";
    label = "Partially verified";
    tooltipMessage =
      "Some procedures of the code do not belong to any known standard or verified component.";
    Icon = ExclamationTriangleIcon;
  }

  const showCoverage =
    typeof coveredProcedures === "number" &&
    typeof totalProcedures === "number" &&
    totalProcedures > 0;

  return (
    <span
      data-testid="verification-status"
      data-status={status}
      className={classNames(
        "inline-flex items-center rounded-md px-1.5 py-0.5 text-xs font-medium",
        colorClassNames
      )}
    >
      <TooltipWrapper
        message={tooltipMessage}
        className="cursor-help inline-flex items-center gap-x-1"
        flipOptions={{ padding: -10 }}
      >
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{label}</span>
        {showCoverage ? (
          <span className="font-mono">
            {coveredProcedures}/{totalProcedures}
          </span>
        ) : null}
      </TooltipWrapper>
    </span>
  );
}
