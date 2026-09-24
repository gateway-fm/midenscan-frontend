import { InfoTooltip } from "components/modules/Tooltip";
import { OrderByDirectionChevron } from "components/modules/Tables/Filters";
import { OrderBy } from "libs/types";
import * as tooltipMessages from "libs/tooltipMessages";

export function NotesTableHeaders({
  orderBy,
  setOrderBy,
}: {
  orderBy: OrderBy;
  setOrderBy: (orderBy: OrderBy) => void;
}) {
  return (
    <thead className="bg-gray-50 dark:bg-darkMuted">
      <tr>
        <th
          scope="col"
          className="w-[40%] whitespace-nowrap py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 dark:text-white sm:pl-6"
        >
          <div className="flex items-center gap-x-1">
            <div>Note ID</div>
            <InfoTooltip message={tooltipMessages.NOTE_ID} />
          </div>
        </th>
        <th
          scope="col"
          className="w-[20%] whitespace-nowrap px-2 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white"
        >
          <div className="flex items-center gap-x-1">
            <div>Type</div>
            <InfoTooltip message={tooltipMessages.NOTE_TYPE} />
          </div>
        </th>
        <th
          scope="col"
          className="w-[20%] whitespace-nowrap px-2 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white"
        >
          <div className="flex items-center gap-x-1">
            <div>Tag</div>
            <InfoTooltip message={tooltipMessages.NOTE_TAG} />
          </div>
        </th>
      </tr>
    </thead>
  );
}
