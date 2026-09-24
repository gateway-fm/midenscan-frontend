import React from "react";
import { graphql, useFragment } from "react-relay";

import {
  BaseItem,
  BlockNumberItem,
  HashItem,
} from "components/modules/Overview";
import { AccountPageOverviewTabFragment_account$key } from "libs/types/__generated__/AccountPageOverviewTabFragment_account.graphql";
import * as tooltipMessages from "libs/tooltipMessages";
import * as paths from "libs/paths";
import { formatByteSize, getBigIntOrNull } from "libs/format";
import { AccountTypeItem } from "../AccountTypeItem";
import { AccountVerificationItem } from "../AccountVerificationItem";

const AccountPageOverviewTabFragmentGRAPHQL = graphql`
  fragment AccountPageOverviewTabFragment_account on Account {
    account_bech
    account_id
    account_type
    code_size

    deployed_at_block_number

    latest_account_update {
      final_state_commitment
      block_number
    }
  }
`;

export function AccountPageOverviewTab({
  accountKey,
}: {
  accountKey: AccountPageOverviewTabFragment_account$key;
}) {
  const account = useFragment(
    AccountPageOverviewTabFragmentGRAPHQL,
    accountKey
  );
  const codeSizeValue = getBigIntOrNull(account.code_size);
  const codeSize =
    codeSizeValue != null && codeSizeValue > BigInt(0)
      ? formatByteSize(account.code_size)
      : null;

  return (
    <dl className="sm:divide-y sm:divide-gray-200 dark:sm:divide-gray-600">
      <HashItem
        title="Account Bech32"
        titleTooltipMsg={tooltipMessages.ACCOUNT_BECH}
        hash={account.account_bech}
        href={paths.account(account.account_bech)}
      />
      <HashItem
        title="Account ID"
        titleTooltipMsg={tooltipMessages.ACCOUNT_ID}
        hash={account.account_id}
      />
      {account.account_type === "Public" ? (
        <AccountVerificationItem accountBech={account.account_bech} />
      ) : null}
      {account.account_type ? (
        <AccountTypeItem accountType={account.account_type} />
      ) : null}
      {codeSize ? (
        <BaseItem
          title="Code Size"
          titleTooltipMsg={tooltipMessages.ACCOUNT_CODE_SIZE}
          displayValue={codeSize}
        />
      ) : null}
      <HashItem
        title="State Commitment"
        titleTooltipMsg={tooltipMessages.ACCOUNT_STATE_COMMITMENT}
        hash={account.latest_account_update.final_state_commitment}
      />
      <BlockNumberItem
        blockNumber={account.latest_account_update.block_number}
        title="Last Updated Block Number"
        tooltipMessage="Number of the block in which the account state commitment was last updated"
      />
    </dl>
  );
}
