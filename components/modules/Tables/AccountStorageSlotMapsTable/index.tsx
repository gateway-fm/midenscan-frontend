import { graphql, useLazyLoadQuery, usePaginationFragment } from "react-relay";

import { ErrorBoundaryWithFallback } from "components/modules/ErrorBoundaryWithFallback";

import { AccountStorageSlotMapsTableError } from "./AccountStorageSlotMapsTableError";
import { AccountStorageSlotMapsTableContainer } from "./AccountStorageSlotMapsTableContainer";
import { AccountStorageSlotMapsTableQuery } from "libs/types/__generated__/AccountStorageSlotMapsTableQuery.graphql";
import { DEFAULT_NUMBER_OF_ROWS } from "components/modules/Tables/Tables.constants";
import {
  LIST_QUERY_OPTIONS,
} from "components/modules/Tables/Tables.constants";
import { AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps$key } from "libs/types/__generated__/AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps.graphql";
import { AccountStorageSlotMapsTableContainerSkeleton } from "./AccountStorageSlotMapsTableContainerSkeleton";
import { SsrSuspense } from "components/modules/SsrSuspense";

export const ACCOUNT_STORAGE_SLOT_MAPS_TABLE_NUMBER_ROWS_PER =
  DEFAULT_NUMBER_OF_ROWS;
export const ACCOUNT_STORAGE_SLOT_MAPS_TABLE_NUMBER_OF_COLUMNS = 3;

const AccountStorageSlotMapsTableQueryGRAPHQL = graphql`
  query AccountStorageSlotMapsTableQuery(
    $first: Int!
    $after: String
    $input: AccountStorageSlotMapsInput!
  ) {
    ...AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps
      @arguments(first: $first, after: $after, input: $input)
  }
`;
const AccountStorageSlotMapsTablePaginationFragmentGRAPHQL = graphql`
  fragment AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps on Query
  @refetchable(queryName: "AccountStorageSlotMapsTablePaginationFragment")
  @argumentDefinitions(
    first: { type: "Int!" }
    after: { type: "String" }
    input: { type: "AccountStorageSlotMapsInput!" }
  ) {
    accountStorageSlotMaps(first: $first, after: $after, input: $input)
      @connection(
        key: "AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps"
      ) {
      edges {
        node {
          id
          ...AccountStorageSlotMapsTableRowFragment_accountStorageSlotMap
        }
      }
    }
  }
`;
function AccountStorageSlotMapsTableInner({
  account_bech,
  slot_index,
}: {
  account_bech: string;
  slot_index: string;
}) {
  const accountStorageSlotMapsTableData =
    useLazyLoadQuery<AccountStorageSlotMapsTableQuery>(
      AccountStorageSlotMapsTableQueryGRAPHQL,
      {
        first: ACCOUNT_STORAGE_SLOT_MAPS_TABLE_NUMBER_ROWS_PER,
        input: {
          account_bech: account_bech,
          slot_index: slot_index,
        },
      },
      LIST_QUERY_OPTIONS
    );
  const { data, isLoadingNext, loadNext, hasNext } = usePaginationFragment<
    AccountStorageSlotMapsTableQuery,
    AccountStorageSlotMapsTablePaginationFragment_accountStorageSlotMaps$key
  >(
    AccountStorageSlotMapsTablePaginationFragmentGRAPHQL,
    accountStorageSlotMapsTableData
  );

  return (
    <AccountStorageSlotMapsTableContainer
      accountStorageSlotMapsData={data}
      isLoadingNext={isLoadingNext}
      loadNext={() => loadNext(ACCOUNT_STORAGE_SLOT_MAPS_TABLE_NUMBER_ROWS_PER)}
      hasNext={hasNext}
    />
  );
}

export function AccountStorageSlotMapsTable({
  account_bech,
  slot_index,
}: {
  account_bech: string;
  slot_index: string;
}) {
  return (
    <ErrorBoundaryWithFallback
      renderFallbackComponent={(error: Error) => (
        <AccountStorageSlotMapsTableError error={error} />
      )}
    >
      <div className="flex flex-col gap-y-3">
        <SsrSuspense
          fallback={<AccountStorageSlotMapsTableContainerSkeleton />}
        >
          <AccountStorageSlotMapsTableInner
            account_bech={account_bech}
            slot_index={slot_index}
          />
        </SsrSuspense>
      </div>
    </ErrorBoundaryWithFallback>
  );
}
