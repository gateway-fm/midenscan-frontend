import React, { useState } from "react";
import { graphql, useFragment } from "react-relay";
import { AccountPageStorageSlotTabFragment_account$key } from "libs/types/__generated__/AccountPageStorageSlotTabFragment_account.graphql";
import {
  AccountStorageSlotMapsTable,
  AccountStorageSlotsTable,
} from "components/modules/Tables";
import { truncateSmart } from "libs/format";

const AccountPageStorageSlotTabFragmentGRAPHQL = graphql`
  fragment AccountPageStorageSlotTabFragment_account on Account {
    account_bech
  }
`;

type AccountStorageSlotMapInfo = {
  mapRoot: string;
  slotIndex: string;
};
export function AccountPageStorageSlotTab({
  accountKey,
}: {
  accountKey: AccountPageStorageSlotTabFragment_account$key;
}) {
  const account = useFragment(
    AccountPageStorageSlotTabFragmentGRAPHQL,
    accountKey
  );
  const [accountStorageSlotMapInfo, setAccountStorageSlotMapInfo] =
    useState<Nullable<AccountStorageSlotMapInfo>>(null);

  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="flex border-b border-gray-200 dark:border-gray-600 bg-white dark:bg-darkMuted"
      >
        <ol
          role="list"
          className="mx-auto flex w-full max-w-screen-xl space-x-4 px-4 sm:px-6 lg:px-8"
        >
          <li className="flex">
            <div className="flex items-center">
              <a
                className={`my-4 text-sm ${
                  accountStorageSlotMapInfo
                    ? "cursor-pointer text-blue-800 dark:text-blue-400 hover:underline hover:text-blue-900 dark:hover:text-blue-300"
                    : "text-gray-400 dark:text-gray-500"
                }`}
                onClick={() => setAccountStorageSlotMapInfo(null)}
              >
                Storage Slots
              </a>
            </div>
          </li>
          {accountStorageSlotMapInfo ? (
            <li className="flex">
              <div className="flex items-center">
                <svg
                  fill="currentColor"
                  viewBox="0 0 24 44"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="h-full w-6 shrink-0 text-gray-200 dark:text-gray-500 cursor-pointer"
                >
                  <path d="M.293 0l22 22-22 22h1.414l22-22-22-22H.293z" />
                </svg>
                <div className="ml-4 text-sm font-medium text-gray-500 dark:text-gray-500">
                  {`Slot Index ${
                    accountStorageSlotMapInfo.slotIndex
                  } - Map Root ${truncateSmart(
                    accountStorageSlotMapInfo.mapRoot
                  )} `}
                </div>
              </div>
            </li>
          ) : null}
        </ol>
      </nav>
      {accountStorageSlotMapInfo ? (
        <AccountStorageSlotMapsTable
          account_bech={account.account_bech}
          slot_index={accountStorageSlotMapInfo.slotIndex}
        />
      ) : (
        <AccountStorageSlotsTable
          account_bech={account.account_bech}
          onClickAccountStorageSlotMapInfo={(mapRoot, slotIndex) =>
            setAccountStorageSlotMapInfo({
              mapRoot: mapRoot,
              slotIndex: slotIndex,
            })
          }
        />
      )}
    </>
  );
}
