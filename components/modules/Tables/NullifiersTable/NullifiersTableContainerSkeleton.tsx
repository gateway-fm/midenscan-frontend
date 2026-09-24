import { useState } from "react";

import { OrderBy } from "libs/types";
import { NullifiersTableContainer } from "./NullifiersTableContainer";

export function NullifiersTableContainerSkeleton() {
  const [orderBy, setOrderBy] = useState<OrderBy>("desc");

  return (
    <NullifiersTableContainer
      nullifiersData={null}
      isLoadingNext={true}
      loadNext={() => {}}
      hasNext={false}
      orderBy={orderBy}
      setOrderBy={setOrderBy}
    />
  );
}
