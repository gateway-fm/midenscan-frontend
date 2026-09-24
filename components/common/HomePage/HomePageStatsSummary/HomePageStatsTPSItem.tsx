import React from "react";
import { graphql, useFragment } from "react-relay";
import { BoltIcon } from "@heroicons/react/20/solid";

import { TooltipWrapper } from "components/modules/Tooltip";
import * as tooltipMessages from "libs/tooltipMessages";
import { HomePageStatsTPSItemFragment_overviewStats$key } from "libs/types/__generated__/HomePageStatsTPSItemFragment_overviewStats.graphql";

const HomePageStatsTPSItemFragmentGRAPHQL = graphql`
  fragment HomePageStatsTPSItemFragment_overviewStats on OverviewStats {
    transactions_per_second
  }
`;

export function HomePageStatsTPSItem({
  overviewStatsKey,
  loading,
}: {
  overviewStatsKey: Nullable<HomePageStatsTPSItemFragment_overviewStats$key>;
  loading: boolean;
}) {
  const overviewStats = useFragment(
    HomePageStatsTPSItemFragmentGRAPHQL,
    overviewStatsKey
  );
  const tps = overviewStats?.transactions_per_second?.toFixed(2);

  return (
    <>
      <TooltipWrapper message={tooltipMessages.TPS}>
        <div className="flex items-center gap-x-2 py-1.5 px-3 bg-white/80 dark:bg-white/5 backdrop-blur-sm border border-slate-200 dark:border-white/10 rounded-full text-xs font-bold text-gray-500 dark:text-gray-400">
          <BoltIcon className="h-4 w-4 fill-primary dark:fill-darkPrimary animate-pulse" />
          TPS
        </div>
      </TooltipWrapper>
      {loading ? (
        <div className="py-1.5 px-3 bg-white/50 dark:bg-white/5 backdrop-blur-sm border border-slate-200 dark:border-white/10 rounded-full">
          <div className="text-gray-300 animate-pulse">
            0.50
          </div>
        </div>
      ) : (
        <div className="bg-primary/5 dark:bg-darkPrimary/5 py-1.5 px-3 rounded-full border border-primary/10 dark:border-white/10 text-primary dark:text-darkPrimary font-bold text-sm">
          {tps}
        </div>
      )}
    </>
  );
}
