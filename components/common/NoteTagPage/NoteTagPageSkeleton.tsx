import { TabOption } from "components/modules/DetailsTab";
import { NoteTagPageContainer } from "./NoteTagPageContainer";
import { NoteTagPageOverviewTabSkeleton } from "./NoteTagPageOverviewTabSkeleton";

export function NoteTagPageSkeleton() {
  return (
    <NoteTagPageContainer
      selectedTab={TabOption.OVERVIEW}
      setSelectedTab={() => {}}
    >
      <NoteTagPageOverviewTabSkeleton />
    </NoteTagPageContainer>
  );
}
