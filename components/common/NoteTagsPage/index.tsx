import React from "react";

import { NoteTagsTable, TableHeader } from "components/modules/Tables";
import { TableContainer } from "components/modules/TableContainer";
import * as tooltipMessages from "libs/tooltipMessages";

export function NoteTagsPage() {
  return (
    <TableContainer>
      <TableHeader title="Note Tags" description={tooltipMessages.NOTE_TYPE} />
      <NoteTagsTable />
    </TableContainer>
  );
}
