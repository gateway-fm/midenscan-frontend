import React from "react";

import { NullifiersPage } from "components/common/NullifiersPage";
import { PageMetaTagWrapper } from "components/modules/PageMetaTagWrapper";

function Nullifiers() {
  return (
    <PageMetaTagWrapper title={`Nullifiers`}>
      <NullifiersPage />
    </PageMetaTagWrapper>
  );
}

export default Nullifiers;
