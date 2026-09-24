import { AccountStorageSlotMapsTableContainer } from "./AccountStorageSlotMapsTableContainer";

export function AccountStorageSlotMapsTableContainerSkeleton() {
  return (
    <AccountStorageSlotMapsTableContainer
      accountStorageSlotMapsData={null}
      isLoadingNext={true}
      loadNext={() => {}}
      hasNext={false}
    />
  );
}
