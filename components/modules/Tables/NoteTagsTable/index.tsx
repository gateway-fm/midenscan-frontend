import { useState } from "react";
import { graphql, useLazyLoadQuery, usePaginationFragment } from "react-relay";

import { OrderBy } from "libs/types";
import { ErrorBoundaryWithFallback } from "components/modules/ErrorBoundaryWithFallback";

import { NoteTagsTableError } from "./NoteTagsTableError";
import { NoteTagsTableContainer } from "./NoteTagsTableContainer";
import { NoteTagsTableQuery } from "libs/types/__generated__/NoteTagsTableQuery.graphql";
import { DEFAULT_NUMBER_OF_ROWS } from "components/modules/Tables/Tables.constants";
import {
  LIST_QUERY_OPTIONS,
} from "components/modules/Tables/Tables.constants";
import { NoteTagsTablePaginationFragment_noteTags$key } from "libs/types/__generated__/NoteTagsTablePaginationFragment_noteTags.graphql";
import { NoteTagsTableContainerSkeleton } from "./NoteTagsTableContainerSkeleton";
import { SsrSuspense } from "components/modules/SsrSuspense";

export const NOTE_TAGS_TABLE_NUMBER_ROWS_PER = DEFAULT_NUMBER_OF_ROWS;
export const NOTE_TAGS_TABLE_NUMBER_OF_COLUMNS = 2;

const NoteTagsTableQueryGRAPHQL = graphql`
  query NoteTagsTableQuery(
    $first: Int!
    $after: String
    $input: NoteTagsInput!
  ) {
    ...NoteTagsTablePaginationFragment_noteTags
      @arguments(first: $first, after: $after, input: $input)
  }
`;
const NoteTagsTablePaginationFragmentGRAPHQL = graphql`
  fragment NoteTagsTablePaginationFragment_noteTags on Query
  @refetchable(queryName: "NoteTagsTablePaginationFragment")
  @argumentDefinitions(
    first: { type: "Int!" }
    after: { type: "String" }
    input: { type: "NoteTagsInput!" }
  ) {
    noteTags(first: $first, after: $after, input: $input)
      @connection(key: "NoteTagsTablePaginationFragment_noteTags") {
      edges {
        node {
          id
          ...NoteTagsTableRowFragment_noteTag
        }
      }
    }
  }
`;
function NoteTagsTableInner({
  orderBy,
  setOrderBy,
}: {
  orderBy: OrderBy;
  setOrderBy: (orderBy: OrderBy) => void;
}) {
  const noteTagsTableData = useLazyLoadQuery<NoteTagsTableQuery>(
    NoteTagsTableQueryGRAPHQL,
    {
      first: NOTE_TAGS_TABLE_NUMBER_ROWS_PER,
      input: {
        sort_by: "number_of_notes",
        order_by: orderBy,
      },
    },
    LIST_QUERY_OPTIONS
  );
  const { data, isLoadingNext, loadNext, hasNext } = usePaginationFragment<
    NoteTagsTableQuery,
    NoteTagsTablePaginationFragment_noteTags$key
  >(NoteTagsTablePaginationFragmentGRAPHQL, noteTagsTableData);

  return (
    <NoteTagsTableContainer
      noteTagsData={data}
      isLoadingNext={isLoadingNext}
      loadNext={() => loadNext(NOTE_TAGS_TABLE_NUMBER_ROWS_PER)}
      hasNext={hasNext}
      orderBy={orderBy}
      setOrderBy={setOrderBy}
    />
  );
}

export function NoteTagsTable() {
  const [orderBy, setOrderBy] = useState<OrderBy>("desc");

  return (
    <ErrorBoundaryWithFallback
      renderFallbackComponent={(error: Error) => (
        <NoteTagsTableError error={error} />
      )}
    >
      <div className="flex flex-col gap-y-3">
        <SsrSuspense fallback={<NoteTagsTableContainerSkeleton />}>
          <NoteTagsTableInner orderBy={orderBy} setOrderBy={setOrderBy} />
        </SsrSuspense>
      </div>
    </ErrorBoundaryWithFallback>
  );
}
