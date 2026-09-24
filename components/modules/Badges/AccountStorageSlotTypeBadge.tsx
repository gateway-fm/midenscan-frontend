import { classNames } from "libs/styles";
import { TooltipWrapper } from "components/modules/Tooltip";

import * as tooltipMessages from "libs/tooltipMessages";
import { MidenAccountStorageSlotType } from "libs/types";

export function AccountStorageSlotTypeBadge({
  accountStorageSlotType,
}: {
  accountStorageSlotType: MidenAccountStorageSlotType;
}) {
  // DEVNOTE: we need the classNames here or else tailwind will not pick it up
  let colorClassNames =
    "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100";
  let tooltipMessage = "";

  if (accountStorageSlotType === "Value") {
    colorClassNames =
      "bg-teal-100 text-teal-800 dark:bg-teal-800 dark:text-teal-100";
    tooltipMessage = tooltipMessages.ACCOUNT_STORAGE_SLOT_VALUE;
  } else if (accountStorageSlotType === "Map") {
    colorClassNames =
      "bg-sky-100 text-purple-800 dark:bg-purple-800 dark:text-purple-100";
    tooltipMessage = tooltipMessages.ACCOUNT_STORAGE_SLOT_MAP;
  }

  return (
    <span
      className={classNames(
        "inline-flex items-center rounded-md px-1.5 py-0.5 text-xs font-medium font-mono",
        colorClassNames
      )}
    >
      <TooltipWrapper
        message={tooltipMessage}
        className="cursor-help"
        flipOptions={{ padding: -10 }}
      >
        {accountStorageSlotType}
      </TooltipWrapper>
    </span>
  );
}
