import { NoteTagPageQuery$data } from "libs/types/__generated__/NoteTagPageQuery.graphql";
import { TabOption } from "components/modules/DetailsTab";
import { NotesTable } from "components/modules/Tables";
import { NoteTagPageOverviewTab } from "./NoteTagPageOverviewTab";

export function NoteTagPageTabs({
  selectedTab,
  noteTagData,
}: {
  selectedTab: TabOption;
  noteTagData: NoteTagPageQuery$data;
}) {
  const noteTag = noteTagData.noteTag;

  switch (selectedTab) {
    case TabOption.OVERVIEW: {
      return <NoteTagPageOverviewTab noteTagKey={noteTag} />;
    }
    case TabOption.NOTES: {
      return <NotesTable note_tag={noteTag.note_tag} />;
    }
  }

  return null;
}
