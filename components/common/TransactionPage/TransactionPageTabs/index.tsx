import { TabOption } from "components/modules/DetailsTab";
import { TransactionPageQuery$data } from "libs/types/__generated__/TransactionPageQuery.graphql";
import { TransactionPageInputNotesTab } from "./TransactionPageInputNotesTab";
import { TransactionPageOutputNotesTab } from "./TransactionPageOutputNotesTab";
import { TransactionPageOverviewTab } from "./TransactionPageOverviewTab";

export function TransactionPageTabs({
  selectedTab,
  transactionData,
}: {
  selectedTab: TabOption;
  transactionData: TransactionPageQuery$data;
}) {
  const transaction = transactionData.transaction;

  switch (selectedTab) {
    case TabOption.OVERVIEW: {
      return <TransactionPageOverviewTab transactionKey={transaction} />;
    }
    case TabOption.NOTES_CONSUMED: {
      return <TransactionPageInputNotesTab transactionKey={transaction} />;
    }
    case TabOption.NOTES_CREATED: {
      return <TransactionPageOutputNotesTab transactionKey={transaction} />;
    }
  }

  return null;
}
