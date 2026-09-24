import InfiniteScroll from "react-infinite-scroll-component";

import { OrderBy } from "libs/types";
import { NoTableRows } from "components/modules/Tables/NoTableRows";
import { EndMessage } from "components/modules/EndMessage";
import { NullifiersTableHeaders } from "./NullifiersTableHeaders";
import { NullifiersTableRow } from "./NullifiersTableRow";
import { NullifiersTableRowsSkeleton } from "./NullifiersTableRowsSkeleton";
import { NullifiersTablePaginationFragment_nullifiers$data } from "libs/types/__generated__/NullifiersTablePaginationFragment_nullifiers.graphql";
import { NULLIFIERS_TABLE_NUMBER_OF_COLUMNS } from ".";

export function NullifiersTableContainer({
  nullifiersData,
  isLoadingNext,
  loadNext,
  hasNext,

  orderBy,
  setOrderBy,
}: {
  nullifiersData: Nullable<NullifiersTablePaginationFragment_nullifiers$data>;
  isLoadingNext: boolean;
  loadNext: () => any;
  hasNext: boolean;

  orderBy: OrderBy;
  setOrderBy: (orderBy: OrderBy) => void;
}) {
  const nullifierEdges = nullifiersData?.nullifiers?.edges;
  const dataLength = nullifierEdges ? nullifierEdges.length * 1000 : 0;
  const noTableRowsFounds =
    nullifierEdges && nullifierEdges.length === 0 && hasNext === false;
  return (
    <InfiniteScroll
      dataLength={dataLength}
      next={loadNext}
      hasMore={hasNext}
      loader={<></>}
      endMessage={<EndMessage />}
      style={{ overflow: "hidden" }}
    >
      <div className="flex flex-col px-0.5 py-0.5">
        <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5">
              <table className="min-w-full divide-y divide-gray-300 dark:divide-gray-600">
                <NullifiersTableHeaders
                  orderBy={orderBy}
                  setOrderBy={setOrderBy}
                />
                <tbody className="divide-y divide-gray-200 dark:divide-gray-600 bg-white dark:bg-darkMuted">
                  {nullifierEdges?.map((nullifierKey) => {
                    return (
                      <NullifiersTableRow
                        key={nullifierKey.node.id}
                        nullifierKey={nullifierKey.node}
                      />
                    );
                  })}
                  {isLoadingNext ? <NullifiersTableRowsSkeleton /> : null}
                  {noTableRowsFounds && (
                    <NoTableRows
                      colSpan={NULLIFIERS_TABLE_NUMBER_OF_COLUMNS}
                      message="No nullifiers found"
                    />
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </InfiniteScroll>
  );
}
