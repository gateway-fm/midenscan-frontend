import { InfoTooltip } from "components/modules/Tooltip";
import * as tooltipMessages from "libs/tooltipMessages";
export function AccountStorageSlotsTableHeaders() {
  return (
    <thead className="bg-gray-50 dark:bg-darkMuted">
      <tr>
        <th
          scope="col"
          className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 dark:text-white sm:pl-6 whitespace-nowrap"
        >
          <div className="flex items-center gap-x-1">
            <div>Slot</div>
            <InfoTooltip message={tooltipMessages.ACCOUNT_STORAGE_SLOT_INDEX} />
          </div>
        </th>
        <th
          scope="col"
          className="px-2 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white"
        >
          <div className="flex items-center gap-x-1">
            <div>Value</div>
            <InfoTooltip
              message={tooltipMessages.ACCOUNT_STORAGE_SLOT_VALUE_MAP}
            />
          </div>
        </th>
        <th
          scope="col"
          className="px-2 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white whitespace-nowrap w-20"
        >
          <div className="flex items-center gap-x-1">
            <div>Type</div>
            <InfoTooltip message={tooltipMessages.ACCOUNT_STORAGE_SLOT_TYPE} />
          </div>
        </th>
        <th
          scope="col"
          className="px-2 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white whitespace-nowrap w-24"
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
