import React from "react";
import { graphql, useFragment } from "react-relay";

import {
  HashItem,
  BlockCommitmentItem,
  BlockNumberItem,
  HumanTimestampItem,
} from "components/modules/Overview";
import * as tooltipMessages from "libs/tooltipMessages";
import { BlockPageOverviewTabFragment_block$key } from "libs/types/__generated__/BlockPageOverviewTabFragment_block.graphql";

const BlockPageOverviewTabFragmentGRAPHQL = graphql`
  fragment BlockPageOverviewTabFragment_block on Block {
    block_commitment
    block_number
    timestamp

    chain_commitment
    account_root
    nullifier_root
    note_root
    tx_commitment
    proof_commitment
  }
`;
export function BlockPageOverviewTab({
  blockKey,
}: {
  blockKey: BlockPageOverviewTabFragment_block$key;
}) {
  const block = useFragment(BlockPageOverviewTabFragmentGRAPHQL, blockKey);

  return (
    <dl className="sm:divide-y sm:divide-gray-200 dark:sm:divide-gray-600">
      <BlockCommitmentItem blockCommitment={block.block_commitment} />
      <BlockNumberItem blockNumber={block.block_number} />
      <HumanTimestampItem
        tooltipMessage={tooltipMessages.BLOCK_TIMESTAMP}
        timestamp={block.timestamp}
      />
      <HashItem
        title="Chain Commitment"
        titleTooltipMsg={tooltipMessages.CHAIN_COMMITMENT}
        hash={block.chain_commitment}
      />
      <HashItem
        title="Account Root"
        titleTooltipMsg={tooltipMessages.ACCOUNT_ROOT}
        hash={block.account_root}
      />
      <HashItem
        title="Nullifier Root"
        titleTooltipMsg={tooltipMessages.NULLIFIER_ROOT}
        hash={block.nullifier_root}
      />
      <HashItem
        title="Note Root"
        titleTooltipMsg={tooltipMessages.NOTE_ROOT}
        hash={block.note_root}
      />
      <HashItem
        title="Transaction Commitment"
        titleTooltipMsg={tooltipMessages.TX_COMMITMENT}
        hash={block.tx_commitment}
      />
      <HashItem
        title="Proof Commitment"
        titleTooltipMsg={tooltipMessages.PROOF_COMMITMENT}
        hash={block.proof_commitment}
      />
    </dl>
  );
}
