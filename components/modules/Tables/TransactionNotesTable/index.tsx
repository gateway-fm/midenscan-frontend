import React from "react";
import { Square2StackIcon } from "@heroicons/react/24/outline";

import { NoteTagBadge, NoteTypeBadge } from "components/modules/Badges";
import { TabOption } from "components/modules/DetailsTab";
import { LinkRef } from "components/modules/LinkRef";
import {
  CopyAddressTooltip,
  InfoTooltip,
  TooltipWrapper,
} from "components/modules/Tooltip";
import { NoTableRows } from "components/modules/Tables/NoTableRows";
import { truncateSmart } from "libs/format";
import * as paths from "libs/paths";
import { MidenNoteType } from "libs/types";

export function TransactionNotesTable({
  headers,
  emptyMessage,
  children,
}: {
  headers: { title: string; tooltipMessage: string }[];
  emptyMessage: string;
  children: React.ReactNode[];
}) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-300 dark:divide-gray-600">
        <thead className="bg-gray-50 dark:bg-darkMuted">
          <tr>
            {headers.map(({ title, tooltipMessage }) => (
              <th
                key={title}
                scope="col"
                className="whitespace-nowrap px-4 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white sm:px-6"
              >
                <div className="flex items-center gap-x-1">
                  <div>{title}</div>
                  <InfoTooltip message={tooltipMessage} />
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-600 bg-white dark:bg-darkMuted dark:text-white">
          {children.length > 0 ? (
            children
          ) : (
            <NoTableRows message={emptyMessage} colSpan={headers.length} />
          )}
        </tbody>
      </table>
    </div>
  );
}

export function TransactionNoteCell({ children }: { children: React.ReactNode }) {
  return (
    <td className="whitespace-nowrap px-4 py-2 text-xs font-medium font-mono text-gray-900 dark:text-white sm:px-6">
      {children}
    </td>
  );
}

export function TransactionNoteHash({
  hash,
  href,
}: {
  hash: string;
  href?: string;
}) {
  const truncatedHash = (
    <TooltipWrapper message={hash}>{truncateSmart(hash)}</TooltipWrapper>
  );

  return (
    <div className="flex items-center gap-x-1">
      {href ? (
        <LinkRef
          href={href}
          className="text-blue-800 dark:text-blue-400 hover:underline"
        >
          {truncatedHash}
        </LinkRef>
      ) : (
        truncatedHash
      )}
      <CopyAddressTooltip address={hash} offsetOptions={{ offset: [0, 7] }}>
        <Square2StackIcon className="h-5 w-4 cursor-pointer" />
      </CopyAddressTooltip>
    </div>
  );
}

// Type and tag of a note, or the reason why they aren't known.
export function TransactionNoteTypeAndTagCells({
  note,
  missingLabel,
  missingTooltipMessage,
}: {
  note: Nullable<{
    readonly note_type: MidenNoteType;
    readonly note_tag: number;
  }>;
  missingLabel: string;
  missingTooltipMessage: string;
}) {
  if (note === null) {
    return (
      <>
        <TransactionNoteCell>
          <TooltipWrapper
            message={missingTooltipMessage}
            className="cursor-help text-gray-500 dark:text-gray-400"
          >
            {missingLabel}
          </TooltipWrapper>
        </TransactionNoteCell>
        <TransactionNoteCell>-</TransactionNoteCell>
      </>
    );
  }

  const noteTag = note.note_tag.toString();
  return (
    <>
      <TransactionNoteCell>
        <NoteTypeBadge noteType={note.note_type} />
      </TransactionNoteCell>
      <TransactionNoteCell>
        <LinkRef
          href={paths.note_tag(noteTag, TabOption.NOTES)}
          className="hover:opacity-80 transition-opacity"
        >
          <NoteTagBadge tag={noteTag} />
        </LinkRef>
      </TransactionNoteCell>
    </>
  );
}
