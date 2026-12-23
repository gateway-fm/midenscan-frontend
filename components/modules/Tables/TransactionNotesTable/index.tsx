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
import * as tooltipMessages from "libs/tooltipMessages";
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

// The type is null for erased notes. The tag is only known for notes that were stored on chain.
export function TransactionNoteTypeAndTagCells({
  noteType,
  noteTag,
}: {
  noteType: Nullable<MidenNoteType>;
  noteTag: Undefinedable<number>;
}) {
  return (
    <>
      <TransactionNoteCell>
        {noteType !== null ? (
          <NoteTypeBadge noteType={noteType} />
        ) : (
          <TooltipWrapper
            message={tooltipMessages.NOTE_ERASED}
            className="cursor-help text-gray-500 dark:text-gray-400"
          >
            Erased
          </TooltipWrapper>
        )}
      </TransactionNoteCell>
      <TransactionNoteCell>
        {noteTag !== undefined ? (
          <LinkRef
            href={paths.note_tag(noteTag.toString(), TabOption.NOTES)}
            className="hover:opacity-80 transition-opacity"
          >
            <NoteTagBadge tag={noteTag.toString()} />
          </LinkRef>
        ) : (
          "-"
        )}
      </TransactionNoteCell>
    </>
  );
}
