import { useEffect, useState } from "react";
import { graphql, useLazyLoadQuery, usePaginationFragment } from "react-relay";

import { OrderBy } from "libs/types";
import { ErrorBoundaryWithFallback } from "components/modules/ErrorBoundaryWithFallback";

import { NullifiersTableError } from "./NullifiersTableError";
import { NullifiersTableContainer } from "./NullifiersTableContainer";
import { NullifiersTableQuery } from "libs/types/__generated__/NullifiersTableQuery.graphql";
import { DEFAULT_NUMBER_OF_ROWS } from "components/modules/Tables/Tables.constants";
import {
  LIST_QUERY_OPTIONS,
} from "components/modules/Tables/Tables.constants";
import { NullifiersTablePaginationFragment_nullifiers$key } from "libs/types/__generated__/NullifiersTablePaginationFragment_nullifiers.graphql";
import { NullifiersTableContainerSkeleton } from "./NullifiersTableContainerSkeleton";
import { SsrSuspense } from "components/modules/SsrSuspense";

export const NULLIFIERS_TABLE_NUMBER_ROWS_PER = DEFAULT_NUMBER_OF_ROWS;
export const NULLIFIERS_TABLE_NUMBER_OF_COLUMNS = 1;

const NullifiersTableQueryGRAPHQL = graphql`
  query NullifiersTableQuery(
    $first: Int!
    $after: String
    $input: NullifiersInput!
  ) {
    ...NullifiersTablePaginationFragment_nullifiers
      @arguments(first: $first, after: $after, input: $input)
  }
`;
const NullifiersTablePaginationFragmentGRAPHQL = graphql`
  fragment NullifiersTablePaginationFragment_nullifiers on Query
  @refetchable(queryName: "NullifiersTablePaginationFragment")
  @argumentDefinitions(
    first: { type: "Int!" }
    after: { type: "String" }
    input: { type: "NullifiersInput!" }
  ) {
    nullifiers(first: $first, after: $after, input: $input)
      @connection(key: "NullifiersTablePaginationFragment_nullifiers") {
      edges {
        node {
          id
          ...NullifiersTableRowFragment_nullifier
        }
      }
    }
  }
`;
function NullifiersTableInner({
  block_number,

  orderBy,
  setOrderBy,
  onCountLoaded,
}: {
  block_number?: number;

  orderBy: OrderBy;
  setOrderBy: (orderBy: OrderBy) => void;
  onCountLoaded?: (count: number) => void;
}) {
  const nullifiersTableData = useLazyLoadQuery<NullifiersTableQuery>(
    NullifiersTableQueryGRAPHQL,
    {
      first: NULLIFIERS_TABLE_NUMBER_ROWS_PER,
      input: {
        block_number: block_number,
        sort_by: "timestamp",
        order_by: orderBy,
      },
    },
    LIST_QUERY_OPTIONS
  );
  const { data, isLoadingNext, loadNext, hasNext } = usePaginationFragment<
    NullifiersTableQuery,
    NullifiersTablePaginationFragment_nullifiers$key
  >(NullifiersTablePaginationFragmentGRAPHQL, nullifiersTableData);

  const edgeCount = data.nullifiers.edges?.length ?? 0;
  useEffect(() => {
    onCountLoaded?.(edgeCount);
  }, [edgeCount, onCountLoaded]);

  return (
    <NullifiersTableContainer
      nullifiersData={data}
      isLoadingNext={isLoadingNext}
      loadNext={() => loadNext(NULLIFIERS_TABLE_NUMBER_ROWS_PER)}
      hasNext={hasNext}
      orderBy={orderBy}
      setOrderBy={setOrderBy}
    />
  );
}

export function NullifiersTable({
  block_number,
  onCountLoaded,
}: {
  block_number?: number;
  onCountLoaded?: (count: number) => void;
}) {
  const [orderBy, setOrderBy] = useState<OrderBy>("desc");

  return (
    <ErrorBoundaryWithFallback
      renderFallbackComponent={(error: Error) => (
        <NullifiersTableError error={error} />
      )}
    >
      <div className="flex flex-col gap-y-3">
        <SsrSuspense fallback={<NullifiersTableContainerSkeleton />}>
          <NullifiersTableInner
            block_number={block_number}
            orderBy={orderBy}
            setOrderBy={setOrderBy}
            onCountLoaded={onCountLoaded}
          />
        </SsrSuspense>
      </div>
    </ErrorBoundaryWithFallback>
  );
}
