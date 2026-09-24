import { AddressSkeleton, NumberSkeleton } from "components/modules/Skeletons";
import { NULLIFIERS_TABLE_NUMBER_ROWS_PER } from ".";

export function NullifiersTableRowsSkeleton() {
  return (
    <>
      {Array.from({ length: NULLIFIERS_TABLE_NUMBER_ROWS_PER }).map(
        (_, index) => {
          return (
            <tr key={index}>
              <AddressSkeleton className="pl-3 sm:pl-6" />
              <NumberSkeleton />
            </tr>
          );
        }
      )}
    </>
  );
}
