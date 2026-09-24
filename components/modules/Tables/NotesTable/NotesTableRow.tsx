import { graphql, useFragment } from "react-relay";
import { Square2StackIcon } from "@heroicons/react/24/outline";

import { LinkRef } from "components/modules/LinkRef";
import {
  CopyAddressTooltip,
  InfoTooltip,
  TooltipWrapper,
} from "components/modules/Tooltip";
import { NotesTableRowFragment_note$key } from "libs/types/__generated__/NotesTableRowFragment_note.graphql";
import { truncateSmart } from "libs/format";
import * as paths from "libs/paths";
import { NoteTypeBadge, NoteTagBadge } from "components/modules/Badges";
import { TabOption } from "components/modules/DetailsTab";

const NotesTableRowFragment_note_GRAPHQL = graphql`
  fragment NotesTableRowFragment_note on Note {
    id
    note_id
    note_type
    block_number
    note_tag
  }
`;
export function NotesTableRow({
  noteKey,
}: {
  noteKey: NotesTableRowFragment_note$key;
}) {
  const note = useFragment(NotesTableRowFragment_note_GRAPHQL, noteKey);

  return (
    <tr
      key={note.id}
      className="hover:bg-gray-50 dark:hover:bg-darkSecondary/10 transition-colors"
    >
      <td className="whitespace-nowrap py-2 pl-4 pr-3 sm:pl-6 text-xs font-medium text-blue-800 dark:text-blue-400 font-mono">
        <div className="flex items-center gap-x-1">
          <LinkRef href={paths.note(note.note_id)} className="hover:underline">
            <TooltipWrapper message={note.note_id}>
              {truncateSmart(note.note_id)}
            </TooltipWrapper>
          </LinkRef>
          <CopyAddressTooltip
            address={note.note_id}
            offsetOptions={{ offset: [0, 7] }}
          >
            <Square2StackIcon className="h-5 w-4 text-gray-900 dark:text-white cursor-pointer" />
          </CopyAddressTooltip>
        </div>
      </td>
      <td className="whitespace-nowrap px-2 py-2 text-sm font-medium text-gray-900 dark:text-white">
        <NoteTypeBadge noteType={note.note_type} />
      </td>
      <td className="whitespace-nowrap py-2 pl-2 pr-3 text-xs font-mono">
        <LinkRef
          href={paths.note_tag(note.note_tag.toString(), TabOption.NOTES)}
          className="hover:opacity-80 transition-opacity"
        >
          <NoteTagBadge tag={note.note_tag.toString()} />
        </LinkRef>
      </td>
    </tr>
  );
}
