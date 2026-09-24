import InfiniteScroll from "react-infinite-scroll-component";

import { NoTableRows } from "components/modules/Tables/NoTableRows";
import { EndMessage } from "components/modules/EndMessage";
import { AccountStorageSlotMapsTableHeaders } from "./AccountStorageSlotMapsTableHeaders";
import { AccountStorageSlotMapsTableRow } from "./AccountStorageSlotMapsTableRow";
import { AccountStorageSlotMapsTableRowsSkeleton } from "./AccountStorageSlotMapsTableRowsSkeleton";
import { AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps$data } from "libs/types/__generated__/AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps.graphql";
import { ACCOUNT_STORAGE_SLOT_MAPS_TABLE_NUMBER_OF_COLUMNS } from ".";

export function AccountStorageSlotMapsTableContainer({
  accountStorageSlotMapsData,
  isLoadingNext,
  loadNext,
  hasNext,
}: {
  accountStorageSlotMapsData: Nullable<AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps$data>;
  isLoadingNext: boolean;
  loadNext: () => any;
  hasNext: boolean;
}) {
  const accountStorageSlotMapEdges =
    accountStorageSlotMapsData?.accountStorageSlotMaps?.edges;
  const dataLength = accountStorageSlotMapEdges
    ? accountStorageSlotMapEdges.length * 1000
    : 0;
  const noTableRowsFounds =
    accountStorageSlotMapEdges &&
    accountStorageSlotMapEdges.length === 0 &&
    hasNext === false;
  return (
    <InfiniteScroll
      dataLength={dataLength}
      next={loadNext}
      hasMore={hasNext}
      loader={<></>}
      endMessage={<EndMessage />}
      style={{ overflow: "hidden" }}
    >
      <div className="flex flex-col">
        <div className="w-full">
          <div className="py-2">
            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-md">
              <table className="w-full divide-y divide-gray-300 dark:divide-gray-600">
                <AccountStorageSlotMapsTableHeaders />
                <tbody className="divide-y divide-gray-200 dark:divide-gray-600 bg-white dark:bg-darkMuted">
                  {accountStorageSlotMapEdges?.map(
                    (accountStorageSlotMapKey) => {
                      return (
                        <AccountStorageSlotMapsTableRow
                          key={accountStorageSlotMapKey.node.id}
                          accountStorageSlotMapKey={
                            accountStorageSlotMapKey.node
                          }
                        />
                      );
                    }
                  )}
                  {isLoadingNext ? (
                    <AccountStorageSlotMapsTableRowsSkeleton />
                  ) : null}
                  {noTableRowsFounds && (
                    <NoTableRows
                      colSpan={
                        ACCOUNT_STORAGE_SLOT_MAPS_TABLE_NUMBER_OF_COLUMNS
                      }
                      message="No account storage slot map found"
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
