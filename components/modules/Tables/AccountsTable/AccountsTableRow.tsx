import { graphql, useFragment } from "react-relay";
import { Square2StackIcon } from "@heroicons/react/24/outline";

import { LinkRef } from "components/modules/LinkRef";
import { CopyAddressTooltip, TooltipWrapper } from "components/modules/Tooltip";
import { AccountsTableRowFragment_account$key } from "libs/types/__generated__/AccountsTableRowFragment_account.graphql";
import { truncateSmart } from "libs/format";
import * as paths from "libs/paths";
import { AccountTypeBadge } from "components/modules/Badges";

const AccountsTableRowFragment_account_GRAPHQL = graphql`
  fragment AccountsTableRowFragment_account on Account {
    id
    account_bech
    account_type
    deployed_at_block_number
  }
`;
export function AccountsTableRow({
  accountsKey,
}: {
  accountsKey: AccountsTableRowFragment_account$key;
}) {
  const account = useFragment(
    AccountsTableRowFragment_account_GRAPHQL,
    accountsKey
  );

  return (
    <tr key={account.id}>
      <td className="whitespace-nowrap py-2 pl-4 pr-3 sm:pl-6 text-xs font-medium text-blue-800 dark:text-blue-400 font-mono">
        <div className="flex items-center gap-x-1">
          <LinkRef
            href={paths.account(account.account_bech)}
            className="hover:underline"
          >
            <TooltipWrapper message={account.account_bech}>
              {truncateSmart(account.account_bech)}
            </TooltipWrapper>
          </LinkRef>
          {account.account_bech ? (
            <CopyAddressTooltip
              address={account.account_bech}
              offsetOptions={{ offset: [0, 7] }}
            >
              <Square2StackIcon className="h-5 w-4 text-gray-900 dark:text-white cursor-pointer" />
            </CopyAddressTooltip>
          ) : null}
        </div>
      </td>
      <td className="whitespace-nowrap px-2 py-2 text-sm font-medium text-gray-900 dark:text-white">
        {account.account_type ? (
          <AccountTypeBadge accountType={account.account_type} />
        ) : null}
      </td>
      <td className="whitespace-nowrap px-2 py-2 text-xs text-blue-800 dark:text-blue-400 font-mono">
        <LinkRef
          href={paths.block(account.deployed_at_block_number)}
          className="hover:underline"
        >
          {account.deployed_at_block_number}
        </LinkRef>
      </td>
    </tr>
  );
}
