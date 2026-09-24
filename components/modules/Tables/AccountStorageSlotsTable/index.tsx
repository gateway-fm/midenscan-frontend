import { graphql, useLazyLoadQuery, usePaginationFragment } from "react-relay";

import { ErrorBoundaryWithFallback } from "components/modules/ErrorBoundaryWithFallback";

import { AccountStorageSlotsTableError } from "./AccountStorageSlotsTableError";
import { AccountStorageSlotsTableContainer } from "./AccountStorageSlotsTableContainer";
import { AccountStorageSlotsTableQuery } from "libs/types/__generated__/AccountStorageSlotsTableQuery.graphql";
import { DEFAULT_NUMBER_OF_ROWS } from "components/modules/Tables/Tables.constants";
import {
  LIST_QUERY_OPTIONS,
} from "components/modules/Tables/Tables.constants";
import { AccountStorageSlotsTablePaginationFragment_accountStorageSlots$key } from "libs/types/__generated__/AccountStorageSlotsTablePaginationFragment_accountStorageSlots.graphql";
import { AccountStorageSlotsTableContainerSkeleton } from "./AccountStorageSlotsTableContainerSkeleton";
import { SsrSuspense } from "components/modules/SsrSuspense";

export const ACCOUNT_STORAGE_SLOTS_TABLE_NUMBER_ROWS_PER =
  DEFAULT_NUMBER_OF_ROWS;
export const ACCOUNT_STORAGE_SLOTS_TABLE_NUMBER_OF_COLUMNS = 4;

const AccountStorageSlotsTableQueryGRAPHQL = graphql`
  query AccountStorageSlotsTableQuery(
    $first: Int!
    $after: String
    $input: AccountStorageSlotsInput!
  ) {
    ...AccountStorageSlotsTablePaginationFragment_accountStorageSlots
      @arguments(first: $first, after: $after, input: $input)
  }
`;
const AccountStorageSlotsTablePaginationFragmentGRAPHQL = graphql`
  fragment AccountStorageSlotsTablePaginationFragment_accountStorageSlots on Query
  @refetchable(queryName: "AccountStorageSlotsTablePaginationFragment")
  @argumentDefinitions(
    first: { type: "Int!" }
    after: { type: "String" }
    input: { type: "AccountStorageSlotsInput!" }
  ) {
    accountStorageSlots(first: $first, after: $after, input: $input)
      @connection(
        key: "AccountStorageSlotsTablePaginationFragment_accountStorageSlots"
      ) {
      edges {
        node {
          id
          ...AccountStorageSlotsTableRowFragment_accountStorageSlot
        }
      }
    }
  }
`;
function AccountStorageSlotsTableInner({
  account_bech,
  onClickAccountStorageSlotMapInfo,
}: {
  account_bech: string;
  onClickAccountStorageSlotMapInfo: OnClickAccountStorageSlotMapInfoType;
}) {
  const accountStorageSlotsTableData =
    useLazyLoadQuery<AccountStorageSlotsTableQuery>(
      AccountStorageSlotsTableQueryGRAPHQL,
      {
        first: ACCOUNT_STORAGE_SLOTS_TABLE_NUMBER_ROWS_PER,
        input: {
          account_bech: account_bech,
        },
      },
      LIST_QUERY_OPTIONS
    );
  const { data, isLoadingNext, loadNext, hasNext } = usePaginationFragment<
    AccountStorageSlotsTableQuery,
    AccountStorageSlotsTablePaginationFragment_accountStorageSlots$key
  >(
    AccountStorageSlotsTablePaginationFragmentGRAPHQL,
    accountStorageSlotsTableData
  );

  return (
    <AccountStorageSlotsTableContainer
      accountStorageSlotsData={data}
      isLoadingNext={isLoadingNext}
      loadNext={() => loadNext(ACCOUNT_STORAGE_SLOTS_TABLE_NUMBER_ROWS_PER)}
      hasNext={hasNext}
      onClickAccountStorageSlotMapInfo={onClickAccountStorageSlotMapInfo}
    />
  );
}

export type OnClickAccountStorageSlotMapInfoType = (
  mapRoot: string,
  slotIndex: string
) => void;
export function AccountStorageSlotsTable({
  account_bech,
  onClickAccountStorageSlotMapInfo,
}: {
  account_bech: string;
  onClickAccountStorageSlotMapInfo: OnClickAccountStorageSlotMapInfoType;
}) {
  return (
    <ErrorBoundaryWithFallback
      renderFallbackComponent={(error: Error) => (
        <AccountStorageSlotsTableError error={error} />
      )}
    >
      <div className="flex flex-col gap-y-3">
        <SsrSuspense fallback={<AccountStorageSlotsTableContainerSkeleton />}>
          <AccountStorageSlotsTableInner
            account_bech={account_bech}
            onClickAccountStorageSlotMapInfo={onClickAccountStorageSlotMapInfo}
          />
        </SsrSuspense>
      </div>
    </ErrorBoundaryWithFallback>
  );
}
