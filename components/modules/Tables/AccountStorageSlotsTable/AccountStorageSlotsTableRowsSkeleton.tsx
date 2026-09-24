import {
  NumberSkeleton,
  AddressSkeletonLong,
} from "components/modules/Skeletons";
import { ACCOUNT_STORAGE_SLOTS_TABLE_NUMBER_ROWS_PER } from ".";

export function AccountStorageSlotsTableRowsSkeleton() {
  return (
    <>
      {Array.from({ length: ACCOUNT_STORAGE_SLOTS_TABLE_NUMBER_ROWS_PER }).map(
        (_, index) => {
          return (
            <tr key={index}>
              <NumberSkeleton className="pl-3 sm:pl-6" number={10} />
              <AddressSkeletonLong />
              <NumberSkeleton />
              <NumberSkeleton number={1000} />
            </tr>
          );
        }
      )}
    </>
  );
}
