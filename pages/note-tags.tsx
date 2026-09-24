import React from "react";

import { NoteTagsPage } from "components/common/NoteTagsPage";
import { PageMetaTagWrapper } from "components/modules/PageMetaTagWrapper";

function NoteTags() {
  return (
    <PageMetaTagWrapper title={`NoteTags`}>
      <NoteTagsPage />
    </PageMetaTagWrapper>
  );
}

export default NoteTags;
