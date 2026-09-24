import { useEffect, useState } from "react";
import { graphql, useLazyLoadQuery, usePaginationFragment } from "react-relay";

import { OrderBy } from "libs/types";
import { ErrorBoundaryWithFallback } from "components/modules/ErrorBoundaryWithFallback";

import { NotesTableError } from "./NotesTableError";
import { NotesTableContainer } from "./NotesTableContainer";
import { NotesTableQuery } from "libs/types/__generated__/NotesTableQuery.graphql";
import { DEFAULT_NUMBER_OF_ROWS } from "components/modules/Tables/Tables.constants";
import {
  LIST_QUERY_OPTIONS,
} from "components/modules/Tables/Tables.constants";
import { NotesTablePaginationFragment_notes$key } from "libs/types/__generated__/NotesTablePaginationFragment_notes.graphql";
import { NotesTableContainerSkeleton } from "./NotesTableContainerSkeleton";
import { SsrSuspense } from "components/modules/SsrSuspense";

export const NOTES_TABLE_NUMBER_ROWS_PER = DEFAULT_NUMBER_OF_ROWS;
export const NOTES_TABLE_NUMBER_OF_COLUMNS = 3;

const NotesTableQueryGRAPHQL = graphql`
  query NotesTableQuery($first: Int!, $after: String, $input: NotesInput!) {
    ...NotesTablePaginationFragment_notes
      @arguments(first: $first, after: $after, input: $input)
  }
`;
const NotesTablePaginationFragmentGRAPHQL = graphql`
  fragment NotesTablePaginationFragment_notes on Query
  @refetchable(queryName: "NotesTablePaginationFragment")
  @argumentDefinitions(
    first: { type: "Int!" }
    after: { type: "String" }
    input: { type: "NotesInput!" }
  ) {
    notes(first: $first, after: $after, input: $input)
      @connection(key: "NotesTablePaginationFragment_notes") {
      edges {
        node {
          id
          ...NotesTableRowFragment_note
        }
      }
    }
  }
`;
function NotesTableInner({
  block_number,
  sender,
  note_tag,

  orderBy,
  setOrderBy,
  onCountLoaded,
}: {
  block_number?: number;
  sender?: string;
  note_tag?: number;

  orderBy: OrderBy;
  setOrderBy: (orderBy: OrderBy) => void;
  onCountLoaded?: (count: number) => void;
}) {
  const notesTableData = useLazyLoadQuery<NotesTableQuery>(
    NotesTableQueryGRAPHQL,
    {
      first: NOTES_TABLE_NUMBER_ROWS_PER,
      input: {
        block_number: block_number,
        sender: sender,
        note_tag: note_tag,
        sort_by: "timestamp",
        order_by: orderBy,
      },
    },
    LIST_QUERY_OPTIONS
  );
  const { data, isLoadingNext, loadNext, hasNext } = usePaginationFragment<
    NotesTableQuery,
    NotesTablePaginationFragment_notes$key
  >(NotesTablePaginationFragmentGRAPHQL, notesTableData);

  const edgeCount = data.notes.edges?.length ?? 0;
  useEffect(() => {
    onCountLoaded?.(edgeCount);
  }, [edgeCount, onCountLoaded]);

  return (
    <NotesTableContainer
      notesData={data}
      isLoadingNext={isLoadingNext}
      loadNext={() => loadNext(NOTES_TABLE_NUMBER_ROWS_PER)}
      hasNext={hasNext}
      orderBy={orderBy}
      setOrderBy={setOrderBy}
    />
  );
}

export function NotesTable({
  block_number,
  sender,
  note_tag,
  onCountLoaded,
}: {
  block_number?: number;
  sender?: string;
  note_tag?: number;
  onCountLoaded?: (count: number) => void;
}) {
  const [orderBy, setOrderBy] = useState<OrderBy>("desc");

  return (
    <ErrorBoundaryWithFallback
      renderFallbackComponent={(error: Error) => (
        <NotesTableError error={error} />
      )}
    >
      <div className="flex flex-col gap-y-3">
        <SsrSuspense fallback={<NotesTableContainerSkeleton />}>
          <NotesTableInner
            block_number={block_number}
            sender={sender}
            note_tag={note_tag}
            orderBy={orderBy}
            setOrderBy={setOrderBy}
            onCountLoaded={onCountLoaded}
          />
        </SsrSuspense>
      </div>
    </ErrorBoundaryWithFallback>
  );
}
