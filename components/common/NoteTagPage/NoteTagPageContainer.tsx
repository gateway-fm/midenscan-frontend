import React from "react";

import { DetailsContainer } from "components/modules/DetailsContainer";
import { DetailsTabs, TabOption } from "components/modules/DetailsTab";
import { TabContainer } from "components/modules/TabContainer";
import * as tooltipMessages from "libs/tooltipMessages";
type NoteTagPageContainerProps = {
  selectedTab: TabOption;
  setSelectedTab: (tabOption: TabOption) => void;
  numberOfNotes?: number;
  children: React.ReactNode;
};
export function NoteTagPageContainer({
  selectedTab,
  setSelectedTab,
  numberOfNotes,
  children,
}: NoteTagPageContainerProps) {
  const detailsTabs = [
    {
      option: TabOption.OVERVIEW,
      displayName: "Overview",
      displayCount: null,
      displayIsVerified: null,
    },
    {
      option: TabOption.NOTES,
      displayName: "Notes",
      displayCount: numberOfNotes ?? null,
      displayIsVerified: null,
    },
  ];

  return (
    <DetailsContainer title="Note Tag" description={tooltipMessages.NOTE_TAG}>
      <div className="px-4 sm:px-6">
        <DetailsTabs
          tabOptions={detailsTabs}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
        />
      </div>
      <TabContainer>{children}</TabContainer>
    </DetailsContainer>
  );
}
