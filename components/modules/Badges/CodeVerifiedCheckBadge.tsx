import { CheckBadgeIcon } from "@heroicons/react/24/solid";

import { TooltipWrapper } from "../Tooltip";

export function CodeVerifiedCheckBadge() {
  return (
    <div className="inline">
      <TooltipWrapper message={"Code Verified"} className="inline cursor-help">
        <CheckBadgeIcon
          className={
            "text-green-400 dark:text-darkGreen h-4 w-4 inline ml-0 mb-0.5"
          }
        />
      </TooltipWrapper>
    </div>
  );
}
