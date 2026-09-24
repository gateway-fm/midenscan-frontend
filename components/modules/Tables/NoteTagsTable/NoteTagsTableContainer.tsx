import InfiniteScroll from "react-infinite-scroll-component";

import { OrderBy } from "libs/types";
import { NoTableRows } from "components/modules/Tables/NoTableRows";
import { EndMessage } from "components/modules/EndMessage";
import { NoteTagsTableHeaders } from "./NoteTagsTableHeaders";
import { NoteTagsTableRow } from "./NoteTagsTableRow";
import { NoteTagsTableRowsSkeleton } from "./NoteTagsTableRowsSkeleton";
import { NoteTagsTablePaginationFragment_noteTags$data } from "libs/types/__generated__/NoteTagsTablePaginationFragment_noteTags.graphql";
import { NOTE_TAGS_TABLE_NUMBER_OF_COLUMNS } from ".";

export function NoteTagsTableContainer({
  noteTagsData,
  isLoadingNext,
  loadNext,
  hasNext,

  orderBy,
  setOrderBy,
}: {
  noteTagsData: Nullable<NoteTagsTablePaginationFragment_noteTags$data>;
  isLoadingNext: boolean;
  loadNext: () => any;
  hasNext: boolean;

  orderBy: OrderBy;
  setOrderBy: (orderBy: OrderBy) => void;
}) {
  const noteTagEdges = noteTagsData?.noteTags?.edges;
  const dataLength = noteTagEdges ? noteTagEdges.length * 1000 : 0;
  const noTableRowsFounds =
    noteTagEdges && noteTagEdges.length === 0 && hasNext === false;
  return (
    <InfiniteScroll
      dataLength={dataLength}
      next={loadNext}
      hasMore={hasNext}
      loader={<></>}
      endMessage={<EndMessage />}
      style={{ overflow: "hidden" }}
    >
      <div className="flex flex-col px-0.5 py-0.5">
        <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5">
              <table className="min-w-full divide-y divide-gray-300 dark:divide-gray-600">
                <NoteTagsTableHeaders
                  orderBy={orderBy}
                  setOrderBy={setOrderBy}
                />
                <tbody className="divide-y divide-gray-200 dark:divide-gray-600 bg-white dark:bg-darkMuted">
                  {noteTagEdges?.map((noteTagKey) => {
                    return (
                      <NoteTagsTableRow
                        key={noteTagKey.node.id}
                        noteTagKey={noteTagKey.node}
                      />
                    );
                  })}
                  {isLoadingNext ? <NoteTagsTableRowsSkeleton /> : null}
                  {noTableRowsFounds && (
                    <NoTableRows
                      colSpan={NOTE_TAGS_TABLE_NUMBER_OF_COLUMNS}
                      message="No note tags found"
                    />
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </InfiniteScroll>
  );
}
