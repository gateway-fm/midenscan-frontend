import {
  NumberSkeleton,
  AddressSkeletonLong,
} from "components/modules/Skeletons";
import { ACCOUNT_STORAGE_SLOT_MAPS_TABLE_NUMBER_ROWS_PER } from ".";

export function AccountStorageSlotMapsTableRowsSkeleton() {
  return (
    <>
      {Array.from({
        length: ACCOUNT_STORAGE_SLOT_MAPS_TABLE_NUMBER_ROWS_PER,
      }).map((_, index) => {
        return (
          <tr key={index}>
            <AddressSkeletonLong
              className="pl-3 sm:pl-6 text-xs"
              address="0x0f00000000000000000000000000000000000000000000000000000000000000	"
            />
            <AddressSkeletonLong
              className="text-xs"
              address="0x0600000000000000000000000000000000000000000000000000000000000000"
            />
            <NumberSkeleton number={1000} className="text-xs" />
          </tr>
        );
      })}
    </>
  );
}
