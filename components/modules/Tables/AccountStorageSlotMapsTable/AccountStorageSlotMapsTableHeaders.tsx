import { InfoTooltip } from "components/modules/Tooltip";
import * as tooltipMessages from "libs/tooltipMessages";

export function AccountStorageSlotMapsTableHeaders() {
  return (
    <thead className="bg-gray-50 dark:bg-darkMuted">
      <tr>
        <th
          scope="col"
          className="whitespace-nowrap pl-3 sm:pl-6 pr-2 pt-4 py-3.5 text-left text-xs font-semibold text-gray-900 dark:text-white"
        >
          <div className="flex items-center gap-x-1">
            <div>Key</div>
            <InfoTooltip message={tooltipMessages.ACCOUNT_STORAGE_SLOT_KEY} />
          </div>
        </th>
        <th
          scope="col"
          className="whitespace-nowrap px-2 pt-4 py-3.5 text-left text-xs font-semibold text-gray-900 dark:text-white"
        >
          <div className="flex items-center gap-x-1">
            <div>Value</div>
            <InfoTooltip message={tooltipMessages.ACCOUNT_STORAGE_SLOT_VALUE} />
          </div>
        </th>
        <th
          scope="col"
          className="whitespace-nowrap px-2 py-3.5 text-left text-xs font-semibold text-gray-900 dark:text-white w-24"
        >
          <div className="flex items-center gap-x-1">
            <div>Block</div>
            <InfoTooltip
              message={
                tooltipMessages.ACCOUNT_STORAGE_SLOT_LAST_UPDATED_BLOCK_NUMBER
              }
            />
          </div>
        </th>
      </tr>
    </thead>
  );
}
