import {
  AddressSkeleton,
  NumberSkeleton,
  SmallNumberSkeleton,
} from "components/modules/Skeletons";
import { ACCOUNT_VAULT_ASSETS_TABLE_NUMBER_ROWS_PER } from ".";

export function AccountVaultAssetsTableRowsSkeleton() {
  return (
    <>
      {Array.from({ length: ACCOUNT_VAULT_ASSETS_TABLE_NUMBER_ROWS_PER }).map(
        (_, index) => {
          return (
            <tr key={index}>
              <NumberSkeleton className="pl-4 sm:pl-6" />
              <SmallNumberSkeleton />
              <AddressSkeleton />
              <SmallNumberSkeleton />
            </tr>
          );
        }
      )}
    </>
  );
}
