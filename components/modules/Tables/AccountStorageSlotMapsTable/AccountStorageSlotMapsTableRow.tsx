import { graphql, useFragment } from "react-relay";

import { LinkRef } from "components/modules/LinkRef";
import { AccountStorageSlotMapsTableRowFragment_accountStorageSlotMap$key } from "libs/types/__generated__/AccountStorageSlotMapsTableRowFragment_accountStorageSlotMap.graphql";
import * as paths from "libs/paths";

const AccountStorageSlotMapsTableRowFragment_accountStorageSlotMap_GRAPHQL = graphql`
  fragment AccountStorageSlotMapsTableRowFragment_accountStorageSlotMap on AccountStorageSlotMap {
    id
    key
    value
    last_updated_at_block_number
    decoded_value
  }
`;

type DecodedValue = {
  type: string;
  display_value: string;
};

function getDisplayValue(raw: string, decoded: unknown): string {
  if (!decoded || typeof decoded !== "object") return raw;
  const d = decoded as DecodedValue;
  if (d.type && d.display_value) {
    return d.display_value;
  }
  return raw;
}

export function AccountStorageSlotMapsTableRow({
  accountStorageSlotMapKey,
}: {
  accountStorageSlotMapKey: AccountStorageSlotMapsTableRowFragment_accountStorageSlotMap$key;
}) {
  const accountStorageSlotMap = useFragment(
    AccountStorageSlotMapsTableRowFragment_accountStorageSlotMap_GRAPHQL,
    accountStorageSlotMapKey
  );

  const displayValue = getDisplayValue(
    accountStorageSlotMap.value,
    accountStorageSlotMap.decoded_value
  );

  return (
    <tr key={accountStorageSlotMap.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors">
      <td className="whitespace-nowrap py-2.5 pr-3 pl-3 sm:pl-6 text-xs text-gray-500 dark:text-gray-400 font-mono">
        {accountStorageSlotMap.key}
      </td>
      <td className="px-2 py-2.5 text-xs text-gray-700 dark:text-gray-200 font-mono break-words w-full">
        {displayValue}
      </td>
      <td className="whitespace-nowrap px-2 py-2.5 text-xs text-blue-600 dark:text-blue-400 font-mono w-24">
        <LinkRef
          href={paths.block(accountStorageSlotMap.last_updated_at_block_number)}
          className="hover:underline"
        >
          {accountStorageSlotMap.last_updated_at_block_number}
        </LinkRef>
      </td>
    </tr>
  );
}
