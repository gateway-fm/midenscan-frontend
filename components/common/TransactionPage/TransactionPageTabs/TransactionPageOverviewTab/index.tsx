import React from "react";
import { graphql, useFragment } from "react-relay";

import { TransactionPageOverviewTabFragment_transaction$key } from "libs/types/__generated__/TransactionPageOverviewTabFragment_transaction.graphql";
import {
  BaseItem,
  HashItem,
  BlockNumberItem,
  HumanTimestampItem,
} from "components/modules/Overview";
import * as paths from "libs/paths";
import * as tooltipMessages from "libs/tooltipMessages";

const TransactionPageOverviewTabFragmentGRAPHQL = graphql`
  fragment TransactionPageOverviewTabFragment_transaction on Transaction {
    transaction_id
    account_bech
    block_number
    transaction_index
    block {
      timestamp
      number_of_transactions
    }
  }
`;
export function TransactionPageOverviewTab({
  transactionKey,
}: {
  transactionKey: TransactionPageOverviewTabFragment_transaction$key;
}) {
  const transaction = useFragment(
    TransactionPageOverviewTabFragmentGRAPHQL,
    transactionKey
  );

  return (
    <dl className="sm:divide-y sm:divide-gray-200 dark:sm:divide-gray-600">
      <HashItem
        title="Transaction ID"
        titleTooltipMsg={tooltipMessages.TRANSACTION_ID}
        hash={transaction.transaction_id}
        href={paths.transaction(transaction.transaction_id)}
      />
      <HashItem
        title="Account Bech"
        titleTooltipMsg={tooltipMessages.TRANSACTION_ACCOUNT_BECH}
        hash={transaction.account_bech}
        href={paths.account(transaction.account_bech)}
      />
      <BlockNumberItem
        blockNumber={transaction.block_number}
        tooltipMessage={tooltipMessages.TRANSACTION_BLOCK_NUMBER}
      />
      <HumanTimestampItem
        tooltipMessage={tooltipMessages.BLOCK_TIMESTAMP}
        timestamp={transaction.block.timestamp}
      />
      <BaseItem
        title="Position in Block"
        titleTooltipMsg={tooltipMessages.TRANSACTION_INDEX}
        displayValue={`${transaction.transaction_index + 1} of ${
          transaction.block.number_of_transactions
        }`}
      />
    </dl>
  );
}
