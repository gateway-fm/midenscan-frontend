import React from "react";
import { graphql, useFragment } from "react-relay";

import {
  BaseItem,
  BlockNumberItem,
  HashItem,
} from "components/modules/Overview";
import { NoteTagPageOverviewTabFragment_noteTag$key } from "libs/types/__generated__/NoteTagPageOverviewTabFragment_noteTag.graphql";
import * as tooltipMessages from "libs/tooltipMessages";
import * as paths from "libs/paths";

const NoteTagPageOverviewTabFragmentGRAPHQL = graphql`
  fragment NoteTagPageOverviewTabFragment_noteTag on NoteTag {
    note_tag
    number_of_notes
  }
`;

export function NoteTagPageOverviewTab({
  noteTagKey,
}: {
  noteTagKey: NoteTagPageOverviewTabFragment_noteTag$key;
}) {
  const noteTag = useFragment(
    NoteTagPageOverviewTabFragmentGRAPHQL,
    noteTagKey
  );

  return (
    <dl className="sm:divide-y sm:divide-gray-200 dark:sm:divide-gray-600">
      <BaseItem
        title="Note Tag"
        titleTooltipMsg={tooltipMessages.NOTE_TAG_FELT}
        displayValue={noteTag.note_tag.toString()}
        href={paths.note_tag(noteTag.note_tag.toString())}
      />
      <BaseItem
        title="Number of Notes"
        titleTooltipMsg={tooltipMessages.NOTE_TAG_NUM}
        displayValue={noteTag.number_of_notes}
      />
    </dl>
  );
}
