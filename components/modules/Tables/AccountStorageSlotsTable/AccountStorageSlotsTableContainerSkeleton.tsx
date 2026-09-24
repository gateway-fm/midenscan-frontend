import { AccountStorageSlotsTableContainer } from "./AccountStorageSlotsTableContainer";

export function AccountStorageSlotsTableContainerSkeleton() {
  return (
    <AccountStorageSlotsTableContainer
      accountStorageSlotsData={null}
      isLoadingNext={true}
      loadNext={() => {}}
      hasNext={false}
      onClickAccountStorageSlotMapInfo={() => {}}
    />
  );
}
