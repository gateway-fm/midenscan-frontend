import { graphql, useFragment } from "react-relay";

import { LinkRef } from "components/modules/LinkRef";
import { NoteTagsTableRowFragment_noteTag$key } from "libs/types/__generated__/NoteTagsTableRowFragment_noteTag.graphql";
import * as paths from "libs/paths";

const NoteTagsTableRowFragment_noteTag_GRAPHQL = graphql`
  fragment NoteTagsTableRowFragment_noteTag on NoteTag {
    id
    note_tag
    number_of_notes
  }
`;
export function NoteTagsTableRow({
  noteTagKey,
}: {
  noteTagKey: NoteTagsTableRowFragment_noteTag$key;
}) {
  const noteTag = useFragment(
    NoteTagsTableRowFragment_noteTag_GRAPHQL,
    noteTagKey
  );

  return (
    <tr key={noteTag.id}>
      <td className="whitespace-nowrap py-2 pl-4 pr-3 text-xs text-blue-800 dark:text-blue-400 font-mono sm:pl-6">
        <LinkRef
          href={paths.note_tag(noteTag.note_tag.toString())}
          className="hover:underline"
        >
          {noteTag.note_tag}
        </LinkRef>
      </td>
      <td className="whitespace-nowrap px-2 py-2 text-sm text-gray-500 dark:text-white">
        <div className="w-fit">{noteTag.number_of_notes}</div>
      </td>
    </tr>
  );
}
