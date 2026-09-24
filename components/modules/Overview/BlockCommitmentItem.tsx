import * as tooltipMessages from "libs/tooltipMessages";
import * as paths from "libs/paths";

import { HashItem } from "./HashItem";

export function BlockCommitmentItem({
  title,
  tooltipMessage,
  blockCommitment,
}: {
  title?: string;
  tooltipMessage?: string;
  blockCommitment: Nullable<string>;
}) {
  if (!blockCommitment) {
    return null;
  }
  const finalTitle = title ?? "Block Commitment";
  const finalTooltipMessage =
    tooltipMessage ?? tooltipMessages.BLOCK_COMMITMENT;

  return (
    <HashItem
      title={finalTitle}
      titleTooltipMsg={finalTooltipMessage}
      hash={blockCommitment}
      href={paths.block(blockCommitment)}
    />
  );
}
