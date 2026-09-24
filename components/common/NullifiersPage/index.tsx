import React from "react";

import { NullifiersTable, TableHeader } from "components/modules/Tables";
import { TableContainer } from "components/modules/TableContainer";
import * as tooltipMessages from "libs/tooltipMessages";
export function NullifiersPage() {
  return (
    <TableContainer>
      <TableHeader title="Nullifiers" description={tooltipMessages.NULLIFIER} />
      <NullifiersTable />
    </TableContainer>
  );
}
