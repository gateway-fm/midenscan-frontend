import { useState } from "react";

import { OrderBy } from "libs/types";
import { NoteTagsTableContainer } from "./NoteTagsTableContainer";

export function NoteTagsTableContainerSkeleton() {
  const [orderBy, setOrderBy] = useState<OrderBy>("desc");

  return (
    <NoteTagsTableContainer
      noteTagsData={null}
      isLoadingNext={true}
      loadNext={() => {}}
      hasNext={false}
      orderBy={orderBy}
      setOrderBy={setOrderBy}
    />
  );
}
