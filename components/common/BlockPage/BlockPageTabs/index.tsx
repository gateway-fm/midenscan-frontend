import { TabOption } from "components/modules/DetailsTab";
import { BlockPageQuery$data } from "libs/types/__generated__/BlockPageQuery.graphql";
import { BlockPageOverviewTab } from "./BlockPageOverviewTab";
import {
  NotesTable,
  TransactionsTable,
  NullifiersTable,
} from "components/modules/Tables";

export function BlockPageTabs({
  selectedTab,
  blockData,
  onNotesCountLoaded,
  onNullifiersCountLoaded,
}: {
  selectedTab: TabOption;
  blockData: BlockPageQuery$data;
  onNotesCountLoaded?: (count: number) => void;
  onNullifiersCountLoaded?: (count: number) => void;
}) {
  const block = blockData.block;

  return (
    <>
      <div
        style={{
          display: selectedTab === TabOption.OVERVIEW ? undefined : "none",
        }}
      >
        <BlockPageOverviewTab blockKey={block} />
      </div>

      <div
        style={{
          display: selectedTab === TabOption.TRANSACTIONS ? undefined : "none",
        }}
      >
        <TransactionsTable block_number={block.block_number} />
      </div>

      <div
        style={{
          display:
            selectedTab === TabOption.NOTES_CREATED ? undefined : "none",
        }}
      >
        <NotesTable
          block_number={block.block_number}
          onCountLoaded={onNotesCountLoaded}
        />
      </div>

      <div
        style={{
          display:
            selectedTab === TabOption.NOTES_CONSUMED ? undefined : "none",
        }}
      >
        <NullifiersTable
          block_number={block.block_number}
          onCountLoaded={onNullifiersCountLoaded}
        />
      </div>
    </>
  );
}
