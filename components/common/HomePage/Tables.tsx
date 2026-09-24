import React, { useEffect } from "react";
import {
  graphql,
  PreloadedQuery,
  usePreloadedQuery,
  useQueryLoader,
} from "react-relay";

import { LinkRef } from "components/modules/LinkRef";
import { BlocksTableMiniQuery$data } from "libs/types/__generated__/BlocksTableMiniQuery.graphql";
import { TransactionsTableMiniQuery$data } from "libs/types/__generated__/TransactionsTableMiniQuery.graphql";
import { TablesQuery } from "libs/types/__generated__/TablesQuery.graphql";
import {
  BLOCKS_TABLE_MINI_NUMBER_ROWS_PER,
} from "components/modules/Tables/BlocksTableMini";
import { BlocksTableMiniContainer } from "components/modules/Tables/BlocksTableMini/BlocksTableMiniContainer";
import { BlocksTableMiniContainerSkeleton } from "components/modules/Tables/BlocksTableMini/BlocksTableMiniContainerSkeleton";
import {
  TRANSACTIONS_TABLE_MINI_NUMBER_ROWS_PER,
} from "components/modules/Tables/TransactionsTableMini";
import { TransactionsTableMiniContainer } from "components/modules/Tables/TransactionsTableMini/TransactionsTableMiniContainer";
import { TransactionsTableMiniContainerSkeleton } from "components/modules/Tables/TransactionsTableMini/TransactionsTableMiniContainerSkeleton";
import * as paths from "libs/paths";
import { HOME_PAGE_REFRESH_INTERVAL_MS } from "components/common/HomePage/constants";

const TablesQueryGRAPHQL = graphql`
  query TablesQuery(
    $blocksFirst: Int!
    $blocksInput: BlocksInput!
    $transactionsFirst: Int!
    $transactionsInput: TransactionsInput!
  ) {
    blocks(first: $blocksFirst, input: $blocksInput) {
      edges {
        node {
          id
          ...BlocksTableMiniRowFragment_block
        }
      }
    }
    transactions(first: $transactionsFirst, input: $transactionsInput) {
      edges {
        node {
          id
          ...TransactionsTableMiniRowFragment_transaction
        }
      }
    }
  }
`;

const TABLES_QUERY_VARIABLES = {
  blocksFirst: BLOCKS_TABLE_MINI_NUMBER_ROWS_PER,
  blocksInput: {
    sort_by: "timestamp",
    order_by: "desc",
  } as const,
  transactionsFirst: TRANSACTIONS_TABLE_MINI_NUMBER_ROWS_PER,
  transactionsInput: {
    sort_by: "timestamp",
    order_by: "desc",
  } as const,
};

function TablesSkeleton() {
  return (
    <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 flex pt-10 gap-x-10 overflow-hidden">
      <div className="w-1/2">
        <div className="flex w-full justify-between mb-2.5">
          <div className="font-semibold ml-0.5 text-primary dark:text-darkPrimary">
            Latest Blocks
          </div>
          <div className="h-5" />
        </div>
        <BlocksTableMiniContainerSkeleton />
      </div>
      <div className="w-1/2">
        <div className="flex w-full justify-between mb-2.5">
          <div className="font-semibold ml-0.5 text-primary dark:text-darkPrimary">
            Latest Transactions
          </div>
          <div className="h-5" />
        </div>
        <TransactionsTableMiniContainerSkeleton />
      </div>
    </div>
  );
}

function TablesInner({
  queryReference,
}: {
  queryReference: PreloadedQuery<TablesQuery>;
}) {
  const data = usePreloadedQuery(TablesQueryGRAPHQL, queryReference);

  const blocksData = React.useMemo(
    () => ({ blocks: data.blocks } as BlocksTableMiniQuery$data),
    [data]
  );
  const transactionsData = React.useMemo(
    () => ({ transactions: data.transactions } as TransactionsTableMiniQuery$data),
    [data]
  );

  return (
    <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 flex pt-10 gap-x-10 overflow-hidden">
      <div className="w-1/2">
        <div className="flex w-full justify-between mb-2.5">
          <div className="font-semibold ml-0.5 text-primary dark:text-darkPrimary">
            Latest Blocks
          </div>
          <LinkRef
            href={paths.blocks}
            className="text-sm hover:underline text-blue-800 dark:text-blue-400"
          >
            View all blocks →
          </LinkRef>
        </div>
        <BlocksTableMiniContainer blocksData={blocksData} isLoading={false} />
      </div>
      <div className="w-1/2">
        <div className="flex w-full justify-between mb-2.5">
          <div className="font-semibold ml-0.5 text-primary dark:text-darkPrimary">
            Latest Transactions
          </div>
          <LinkRef
            href={paths.transactions}
            className="text-sm hover:underline text-blue-800 dark:text-blue-400"
          >
            View all transactions →
          </LinkRef>
        </div>
        <TransactionsTableMiniContainer
          transactionsData={transactionsData}
          isLoading={false}
        />
      </div>
    </div>
  );
}

function TablesLoader({ imediatelyLoad = true }: { imediatelyLoad?: boolean }) {
  const [queryReference, loadQuery] =
    useQueryLoader<TablesQuery>(TablesQueryGRAPHQL);

  useEffect(() => {
    if (imediatelyLoad) {
      loadQuery(TABLES_QUERY_VARIABLES, { fetchPolicy: "network-only" });
    }

    const intervalId = setInterval(() => {
      loadQuery(TABLES_QUERY_VARIABLES, { fetchPolicy: "network-only" });
    }, HOME_PAGE_REFRESH_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, [imediatelyLoad, loadQuery]);

  if (!queryReference) {
    return <TablesSkeleton />;
  }

  return <TablesInner queryReference={queryReference} />;
}

export function Tables() {
  return <TablesErrorBoundary />;
}

interface TablesErrorBoundaryProps {}

interface TablesErrorBoundaryState {
  hasError: boolean;
}

class TablesErrorBoundary extends React.Component<
  TablesErrorBoundaryProps,
  TablesErrorBoundaryState
> {
  public state: TablesErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(error: Error) {
    console.error("Error in Tables:", error);
    return { hasError: true };
  }

  render() {
    return <TablesLoader imediatelyLoad={!this.state.hasError} />;
  }
}
