import { OverviewHashSkeleton } from "components/modules/Skeletons";

export function NoteTagPageOverviewTabSkeleton() {
  return (
    <dl className="sm:divide-y sm:divide-gray-200 dark:sm:divide-gray-600">
      <OverviewHashSkeleton />
      <OverviewHashSkeleton />
    </dl>
  );
}
