import { graphql, useFragment } from "react-relay";

import { LinkRef } from "components/modules/LinkRef";
import { AccountStorageSlotsTableRowFragment_accountStorageSlot$key } from "libs/types/__generated__/AccountStorageSlotsTableRowFragment_accountStorageSlot.graphql";
import * as paths from "libs/paths";
import { AccountStorageSlotTypeBadge } from "components/modules/Badges";
import { OnClickAccountStorageSlotMapInfoType } from "./";

const AccountStorageSlotsTableRowFragment_accountStorageSlot_GRAPHQL = graphql`
  fragment AccountStorageSlotsTableRowFragment_accountStorageSlot on AccountStorageSlot {
    id
    slot_index
    value
    account_storage_slot_type
    map_items_count
    last_updated_at_block_number
    decoded_value
  }
`;

type DecodedValue = {
  type: string;
  display_value: string;
};

function getMapDisplayValue(mapItemsCount: string): string {
  const count = Number.parseInt(mapItemsCount, 10);

  if (!Number.isFinite(count) || count < 0) {
    return "Map";
  }

  if (count === 0) {
    return "Empty map";
  }

  if (count === 1) {
    return "Map with 1 item";
  }

  return `Map with ${count} items`;
}

function getDisplayValue(raw: string, decoded: unknown): string {
  if (!decoded || typeof decoded !== "object") return raw;
  const d = decoded as DecodedValue;
  if (d.type && d.display_value) {
    return d.display_value;
  }
  return raw;
}

export function AccountStorageSlotsTableRow({
  accountStorageSlotKey,
  onClickAccountStorageSlotMapInfo,
}: {
  accountStorageSlotKey: AccountStorageSlotsTableRowFragment_accountStorageSlot$key;
  onClickAccountStorageSlotMapInfo: OnClickAccountStorageSlotMapInfoType;
}) {
  const accountStorageSlot = useFragment(
    AccountStorageSlotsTableRowFragment_accountStorageSlot_GRAPHQL,
    accountStorageSlotKey
  );

  const displayValue =
    accountStorageSlot.account_storage_slot_type === "Map"
      ? getMapDisplayValue(accountStorageSlot.map_items_count)
      : getDisplayValue(
          accountStorageSlot.value,
          accountStorageSlot.decoded_value
        );

  return (
    <tr key={accountStorageSlot.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors">
      <td className="whitespace-nowrap py-2.5 pl-4 pr-3 text-xs text-gray-500 dark:text-gray-400 font-mono sm:pl-6">
        {accountStorageSlot.slot_index}
      </td>
      {accountStorageSlot.account_storage_slot_type === "Value" ? (
        <td className="px-2 py-2.5 text-xs text-gray-700 dark:text-gray-200 font-mono break-words w-full">
          {displayValue}
        </td>
      ) : (
        <td
          className="px-2 py-2.5 text-xs text-blue-600 dark:text-blue-400 cursor-pointer hover:underline hover:text-blue-700 dark:hover:text-blue-300 font-mono break-words w-full"
          onClick={() =>
            onClickAccountStorageSlotMapInfo(
              accountStorageSlot.value,
              accountStorageSlot.slot_index
            )
          }
        >
          {displayValue}
        </td>
      )}
      <td className="whitespace-nowrap px-2 py-2.5 text-sm font-medium text-gray-900 dark:text-white w-20">
        <AccountStorageSlotTypeBadge
          accountStorageSlotType={accountStorageSlot.account_storage_slot_type}
        />
      </td>
      <td className="whitespace-nowrap px-2 py-2.5 text-xs font-mono text-blue-600 dark:text-blue-400 w-24">
        <LinkRef
          href={paths.block(accountStorageSlot.last_updated_at_block_number)}
          className="hover:underline"
        >
          {accountStorageSlot.last_updated_at_block_number}
        </LinkRef>
      </td>
    </tr>
  );
}
