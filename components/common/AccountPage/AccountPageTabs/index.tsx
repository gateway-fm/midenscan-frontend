import { AccountPageQuery$data } from "libs/types/__generated__/AccountPageQuery.graphql";
import { TabOption } from "components/modules/DetailsTab";
import {
  AccountVaultAssetsTable,
  NotesTable,
  TransactionsTable,
} from "components/modules/Tables";
import { AccountPageOverviewTab } from "./AccountPageOverviewTab";
import { AccountPageCodeTab } from "./AccountPageCodeTab";
import { AccountPageStorageSlotTab } from "./AccountPageStorageSlotTab";

export function AccountPageTabs({
  selectedTab,
  accountData,
}: {
  selectedTab: TabOption;
  accountData: AccountPageQuery$data;
}) {
  const account = accountData.account;

  switch (selectedTab) {
    case TabOption.OVERVIEW: {
      return <AccountPageOverviewTab accountKey={account} />;
    }
    case TabOption.TRANSACTIONS: {
      return <TransactionsTable account_bech={account.account_bech} />;
    }
    case TabOption.NOTES_ISSUED: {
      return <NotesTable sender={account.account_bech} />;
    }
    case TabOption.ACCOUNT_VAULT_ASSETS: {
      return <AccountVaultAssetsTable account_bech={account.account_bech} />;
    }
    case TabOption.ACCOUNT_CODE: {
      return <AccountPageCodeTab accountBech={account.account_bech} />;
    }
    case TabOption.ACCOUNT_STORAGE_SLOTS: {
      return <AccountPageStorageSlotTab accountKey={account} />;
    }
  }

  return null;
}
