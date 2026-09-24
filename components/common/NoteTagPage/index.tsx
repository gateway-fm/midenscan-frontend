import { graphql, useLazyLoadQuery } from "react-relay";
import { useRouter } from "next/router";

import { NoteTagPageQuery } from "libs/types/__generated__/NoteTagPageQuery.graphql";
import { useDetailsTabState, TabOption } from "components/modules/DetailsTab";
import { ErrorBoundaryWithFallback } from "components/modules/ErrorBoundaryWithFallback";
import { SsrSuspense } from "components/modules/SsrSuspense";
import { NoteTagPageContainer } from "./NoteTagPageContainer";
import { NoteTagPageError } from "./NoteTagPageError";
import { NoteTagPageSkeleton } from "./NoteTagPageSkeleton";
import { NoteTagPageTabs } from "./NoteTagPageTabs";

const NoteTagPageQueryGRAPHQL = graphql`
  query NoteTagPageQuery($input: NoteTagInput!) {
    noteTag(input: $input) {
      note_tag
      number_of_notes
      ...NoteTagPageOverviewTabFragment_noteTag
    }
  }
`;
function NoteTagPageInner({ noteTag }: { noteTag: bigint }) {
  const router = useRouter();
  const initialTab = (router.query.tab as TabOption) || TabOption.OVERVIEW;

  const [selectedTab, setSelectedTab] = useDetailsTabState(initialTab);
  const noteTagData = useLazyLoadQuery<NoteTagPageQuery>(
    NoteTagPageQueryGRAPHQL,
    {
      input: {
        note_tag: Number(noteTag),
      },
    }
  );

  return (
    <NoteTagPageContainer
      selectedTab={selectedTab}
      setSelectedTab={setSelectedTab}
      numberOfNotes={noteTagData.noteTag.number_of_notes}
    >
      <NoteTagPageTabs selectedTab={selectedTab} noteTagData={noteTagData} />
    </NoteTagPageContainer>
  );
}

export function NoteTagPage({
  noteTag,
  loading,
}: {
  noteTag: Nullable<bigint>;
  loading: boolean;
}) {
  if (loading) {
    return <NoteTagPageSkeleton />;
  }

  if (noteTag === null) {
    return <NoteTagPageError error={new Error("Note Tag does not exist")} />;
  }

  return (
    <ErrorBoundaryWithFallback
      renderFallbackComponent={(error: Error) => (
        <NoteTagPageError error={error} />
      )}
    >
      <SsrSuspense fallback={<NoteTagPageSkeleton />}>
        <NoteTagPageInner noteTag={noteTag} />
      </SsrSuspense>
    </ErrorBoundaryWithFallback>
  );
}
