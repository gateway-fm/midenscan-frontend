import { InfoTooltip } from "components/modules/Tooltip";
import { OrderBy } from "libs/types";
import { OrderByDirectionChevron } from "components/modules/Tables/Filters";
import * as tooltipMessages from "libs/tooltipMessages";

export function NoteTagsTableHeaders({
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
          className="whitespace-nowrap py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 dark:text-white sm:pl-6"
        >
          <div className="flex items-center gap-x-1">
            <div>Note Tag</div>
            <InfoTooltip message={tooltipMessages.NOTE_TAG_FELT} />
          </div>
        </th>
        <th
          scope="col"
          className="whitespace-nowrap px-2 pt-4 py-3.5 text-left text-xs font-semibold text-gray-900 dark:text-white"
        >
          <div className="flex items-center gap-x-1">
            <div>Num. of Notes</div>
            <InfoTooltip message={tooltipMessages.NOTE_TAG_NUM} />
            <OrderByDirectionChevron
              orderBy={orderBy}
              setOrderBy={setOrderBy}
            />
          </div>
        </th>
      </tr>
    </thead>
  );
}
