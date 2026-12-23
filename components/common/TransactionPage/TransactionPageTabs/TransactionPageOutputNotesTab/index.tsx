import React from "react";
import { graphql, useFragment } from "react-relay";

import {
  TransactionNoteCell,
  TransactionNoteHash,
  TransactionNotesTable,
  TransactionNoteTypeAndTagCells,
} from "components/modules/Tables/TransactionNotesTable";
import { TransactionPageOutputNotesTabFragment_transaction$key } from "libs/types/__generated__/TransactionPageOutputNotesTabFragment_transaction.graphql";
import * as paths from "libs/paths";
import * as tooltipMessages from "libs/tooltipMessages";

const TransactionPageOutputNotesTabFragmentGRAPHQL = graphql`
  fragment TransactionPageOutputNotesTabFragment_transaction on Transaction {
    output_notes {
      note_id
      note {
        note_type
        note_tag
      }
    }
  }
`;
export function TransactionPageOutputNotesTab({
  transactionKey,
}: {
  transactionKey: TransactionPageOutputNotesTabFragment_transaction$key;
}) {
  const transaction = useFragment(TransactionPageOutputNotesTabFragmentGRAPHQL, transactionKey);

  return (
    <TransactionNotesTable
      headers={[
        { title: "Note ID", tooltipMessage: tooltipMessages.NOTE_ID },
        { title: "Type", tooltipMessage: tooltipMessages.NOTE_TYPE },
        { title: "Tag", tooltipMessage: tooltipMessages.NOTE_TAG },
      ]}
      emptyMessage="No notes created by this transaction"
    >
      {transaction.output_notes.map(({ note_id, note }) => (
        <tr key={note_id}>
          <TransactionNoteCell>
            <TransactionNoteHash
              hash={note_id}
              href={note ? paths.note(note_id) : undefined}
            />
          </TransactionNoteCell>
          <TransactionNoteTypeAndTagCells
            note={note}
            missingLabel="Not in a block"
            missingTooltipMessage={tooltipMessages.OUTPUT_NOTE_ERASED}
          />
        </tr>
      ))}
    </TransactionNotesTable>
  );
}
