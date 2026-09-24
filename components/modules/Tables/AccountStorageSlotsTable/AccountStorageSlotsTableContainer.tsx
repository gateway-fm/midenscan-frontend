import InfiniteScroll from "react-infinite-scroll-component";

import { NoTableRows } from "components/modules/Tables/NoTableRows";
import { EndMessage } from "components/modules/EndMessage";
import { AccountStorageSlotsTableHeaders } from "./AccountStorageSlotsTableHeaders";
import { AccountStorageSlotsTableRow } from "./AccountStorageSlotsTableRow";
import { AccountStorageSlotsTableRowsSkeleton } from "./AccountStorageSlotsTableRowsSkeleton";
import { AccountStorageSlotsTablePaginationFragment_accountStorageSlots$data } from "libs/types/__generated__/AccountStorageSlotsTablePaginationFragment_accountStorageSlots.graphql";
import {
  ACCOUNT_STORAGE_SLOTS_TABLE_NUMBER_OF_COLUMNS,
  OnClickAccountStorageSlotMapInfoType,
} from "./";

export function AccountStorageSlotsTableContainer({
  accountStorageSlotsData,
  isLoadingNext,
  loadNext,
  hasNext,

  onClickAccountStorageSlotMapInfo,
}: {
  accountStorageSlotsData: Nullable<AccountStorageSlotsTablePaginationFragment_accountStorageSlots$data>;
  isLoadingNext: boolean;
  loadNext: () => any;
  hasNext: boolean;

  onClickAccountStorageSlotMapInfo: OnClickAccountStorageSlotMapInfoType;
}) {
  const accountStorageSlotEdges =
    accountStorageSlotsData?.accountStorageSlots?.edges;
  const dataLength = accountStorageSlotEdges
    ? accountStorageSlotEdges.length * 1000
    : 0;
  const noTableRowsFounds =
    accountStorageSlotEdges &&
    accountStorageSlotEdges.length === 0 &&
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
                <AccountStorageSlotsTableHeaders />
                <tbody className="divide-y divide-gray-200 dark:divide-gray-600 bg-white dark:bg-darkMuted">
                  {accountStorageSlotEdges?.map((accountStorageSlotKey) => {
                    return (
                      <AccountStorageSlotsTableRow
                        key={accountStorageSlotKey.node.id}
                        accountStorageSlotKey={accountStorageSlotKey.node}
                        onClickAccountStorageSlotMapInfo={
                          onClickAccountStorageSlotMapInfo
                        }
                      />
                    );
                  })}
                  {isLoadingNext ? (
                    <AccountStorageSlotsTableRowsSkeleton />
                  ) : null}
                  {noTableRowsFounds && (
                    <NoTableRows
                      colSpan={ACCOUNT_STORAGE_SLOTS_TABLE_NUMBER_OF_COLUMNS}
                      message="No account storage slots found"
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
