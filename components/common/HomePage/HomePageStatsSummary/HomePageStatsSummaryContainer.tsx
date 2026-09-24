import { LinkRef } from "components/modules/LinkRef";
import { StatsSkeleton } from "components/modules/Skeletons";
import { NumberTicker } from "components/modules/NumberTicker";
import { HomePageStatsSummaryOverviewStatsQuery$data } from "libs/types/__generated__/HomePageStatsSummaryOverviewStatsQuery.graphql";
import { useHomePageStatsInfo } from "./useHomePageStatsInfo";
import { HomePageStatsTPSItem } from "./HomePageStatsTPSItem";
import { HomePageNetworkStatus } from "./HomePageNetworkStatus";

export function HomePageStatsSummaryContainer({
  overviewStatsData,
  loading,
}: {
  overviewStatsData: Nullable<HomePageStatsSummaryOverviewStatsQuery$data>;
  loading: boolean;
}) {
  const statsInfo = useHomePageStatsInfo(
    overviewStatsData?.overviewStats ?? null
  );

  return (
    <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 pt-8 pb-8">
      <div className="flex w-full flex-wrap items-center gap-4">
        <div className="flex items-center gap-3 flex-wrap">
          <HomePageStatsTPSItem
            overviewStatsKey={overviewStatsData?.overviewStats ?? null}
            loading={loading}
          />
          <HomePageNetworkStatus />
        </div>
      </div>
      <dl className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {statsInfo.map((statsInfo) => (
          <LinkRef
            key={statsInfo.name}
            href={statsInfo.href}
            className="group relative overflow-hidden rounded-2xl bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 p-6 shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-300 backdrop-blur-sm"
          >
            <dt className="flex items-center gap-x-3 mb-4">
              <div className="p-2 rounded-lg bg-primary/10 dark:bg-darkPrimary/10 group-hover:bg-primary/20 dark:group-hover:bg-darkPrimary/20 transition-colors">
                <statsInfo.icon
                  className="h-5 w-5 text-primary dark:text-darkPrimary"
                  aria-hidden="true"
                />
              </div>
              <p className="truncate text-sm font-semibold text-gray-500 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                {statsInfo.name}
              </p>
            </dt>
            <dd className="flex items-baseline justify-between">
              {loading ? (
                <StatsSkeleton />
              ) : (
                <div className="flex items-baseline">
                  <NumberTicker textClassName="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                    {statsInfo.stat}
                  </NumberTicker>
                </div>
              )}
              <div className="opacity-0 group-hover:opacity-100 transition-opacity text-primary dark:text-darkPrimary">
                <span className="text-xs font-medium">View →</span>
              </div>
            </dd>
            <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <statsInfo.icon className="h-24 w-24 text-primary dark:text-darkPrimary" />
            </div>
          </LinkRef>
        ))}
      </dl>
    </div>
  );
}
