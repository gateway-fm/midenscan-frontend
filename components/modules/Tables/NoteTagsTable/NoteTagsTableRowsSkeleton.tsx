import { NumberSkeleton, NumTxsSkeleton } from "components/modules/Skeletons";
import { NOTE_TAGS_TABLE_NUMBER_ROWS_PER } from ".";

export function NoteTagsTableRowsSkeleton() {
  return (
    <>
      {Array.from({ length: NOTE_TAGS_TABLE_NUMBER_ROWS_PER }).map(
        (_, index) => {
          return (
            <tr key={index}>
              <NumberSkeleton className="pl-3 sm:pl-6" />
              <NumTxsSkeleton />
            </tr>
          );
        }
      )}
    </>
  );
}
