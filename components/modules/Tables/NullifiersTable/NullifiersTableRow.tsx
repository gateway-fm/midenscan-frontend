import { graphql, useFragment } from "react-relay";
import { Square2StackIcon } from "@heroicons/react/24/outline";

import { LinkRef } from "components/modules/LinkRef";
import { CopyAddressTooltip, TooltipWrapper } from "components/modules/Tooltip";
import { NullifiersTableRowFragment_nullifier$key } from "libs/types/__generated__/NullifiersTableRowFragment_nullifier.graphql";
import { truncateSmart } from "libs/format";
import * as paths from "libs/paths";

const NullifiersTableRowFragment_nullifier_GRAPHQL = graphql`
  fragment NullifiersTableRowFragment_nullifier on Nullifier {
    id
    nullifier
    block_number
  }
`;
export function NullifiersTableRow({
  nullifierKey,
}: {
  nullifierKey: NullifiersTableRowFragment_nullifier$key;
}) {
  const nullifier = useFragment(
    NullifiersTableRowFragment_nullifier_GRAPHQL,
    nullifierKey
  );

  return (
    <tr key={nullifier.id}>
      <td className="whitespace-nowrap py-2 pl-4 pr-3 sm:pl-6 text-xs font-medium text-blue-800 dark:text-blue-400 font-mono">
        <div className="flex items-center gap-x-1">
          <LinkRef
            href={paths.nullifier(nullifier.nullifier)}
            className="hover:underline"
          >
            <TooltipWrapper message={nullifier.nullifier}>
              {truncateSmart(nullifier.nullifier)}
            </TooltipWrapper>
          </LinkRef>
          <CopyAddressTooltip
            address={nullifier.nullifier}
            offsetOptions={{ offset: [0, 7] }}
          >
            <Square2StackIcon className="h-5 w-4 text-gray-900 dark:text-white cursor-pointer" />
          </CopyAddressTooltip>
        </div>
      </td>
    </tr>
  );
}
