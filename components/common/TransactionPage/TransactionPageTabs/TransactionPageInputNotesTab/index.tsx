import React from "react";
import { graphql, useFragment } from "react-relay";

import {
  TransactionNoteCell,
  TransactionNoteHash,
  TransactionNotesTable,
  TransactionNoteTypeAndTagCells,
} from "components/modules/Tables/TransactionNotesTable";
import { TransactionPageInputNotesTabFragment_transaction$key } from "libs/types/__generated__/TransactionPageInputNotesTabFragment_transaction.graphql";
import * as paths from "libs/paths";
import * as tooltipMessages from "libs/tooltipMessages";

const TransactionPageInputNotesTabFragmentGRAPHQL = graphql`
  fragment TransactionPageInputNotesTabFragment_transaction on Transaction {
    input_notes {
      nullifier
      erased
      note {
        note_id
        note_type
        note_tag
      }
    }
  }
`;
export function TransactionPageInputNotesTab({
  transactionKey,
}: {
  transactionKey: TransactionPageInputNotesTabFragment_transaction$key;
}) {
  const transaction = useFragment(TransactionPageInputNotesTabFragmentGRAPHQL, transactionKey);

  return (
    <TransactionNotesTable
      headers={[
        {
          title: "Nullifier",
          tooltipMessage: tooltipMessages.INPUT_NOTE_NULLIFIER,
        },
        { title: "Note ID", tooltipMessage: tooltipMessages.NOTE_ID },
        { title: "Type", tooltipMessage: tooltipMessages.NOTE_TYPE },
        { title: "Tag", tooltipMessage: tooltipMessages.NOTE_TAG },
      ]}
      emptyMessage="No notes consumed by this transaction"
    >
      {transaction.input_notes.map(({ nullifier, erased, note }) => (
        <tr key={nullifier}>
          <TransactionNoteCell>
            <TransactionNoteHash
              hash={nullifier}
              href={erased ? undefined : paths.nullifier(nullifier)}
            />
          </TransactionNoteCell>
          <TransactionNoteCell>
            {note ? (
              <TransactionNoteHash
                hash={note.note_id}
                href={paths.note(note.note_id)}
              />
            ) : (
              "-"
            )}
          </TransactionNoteCell>
          <TransactionNoteTypeAndTagCells
            noteType={note?.note_type ?? (erased ? null : "Private")}
            noteTag={note?.note_tag}
          />
        </tr>
      ))}
    </TransactionNotesTable>
  );
}
