import React from "react";
import { useRouter } from "next/router";

import { getBigIntOrNull, truncateValue } from "libs/format";
import { PageMetaTagWrapper } from "components/modules/PageMetaTagWrapper";
import { NoteTagPage } from "components/common/NoteTagPage";

function NoteTag() {
  const router = useRouter();
  const noteTag = getBigIntOrNull(router.query.note_tag);
  const truncatedNoteTag = noteTag ? truncateValue(noteTag.toString()) : "";

  return (
    <PageMetaTagWrapper title={`NoteTag ${truncatedNoteTag}`}>
      <NoteTagPage noteTag={noteTag} loading={!router.isReady} />
    </PageMetaTagWrapper>
  );
}

export default NoteTag;
